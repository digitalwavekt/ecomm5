const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Joi = require('joi');
const supabase = require('../config/supabase');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Validation schemas
const signupSchema = Joi.object({
  mobile: Joi.string().pattern(/^[6-9]\d{9}$/).required().messages({
    'string.pattern.base': 'Enter a valid 10-digit Indian mobile number',
  }),
  password: Joi.string().min(6).max(50).required(),
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().optional().allow(''),
});

const signinSchema = Joi.object({
  mobile: Joi.string().required(),
  password: Joi.string().required(),
});

// ─── SIGNUP ──────────────────────────────────────────────────────────
router.post('/signup', async (req, res) => {
  try {
    const { error, value } = signupSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { mobile, password, name, email } = value;

    // Check existing
    const { data: existing } = await supabase
      .from('users')
      .select('id')
      .eq('mobile', mobile)
      .single();

    if (existing) {
      return res.status(409).json({ error: 'Mobile number already registered' });
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, 12);

    // Create user
    const { data: user, error: insertErr } = await supabase
      .from('users')
      .insert({ mobile, password_hash, name, email: email || null })
      .select('id, mobile, name, email, created_at')
      .single();

    if (insertErr) throw insertErr;

    const token = jwt.sign(
      { id: user.id, mobile: user.mobile, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Account created successfully',
      token,
      user: { id: user.id, mobile: user.mobile, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Signup failed' });
  }
});

// ─── SIGNIN ──────────────────────────────────────────────────────────
router.post('/signin', async (req, res) => {
  try {
    const { error, value } = signinSchema.validate(req.body);
    if (error) return res.status(400).json({ error: error.details[0].message });

    const { mobile, password } = value;

    const { data: user, error: fetchErr } = await supabase
      .from('users')
      .select('id, mobile, name, email, password_hash')
      .eq('mobile', mobile)
      .single();

    if (fetchErr || !user) {
      return res.status(401).json({ error: 'Invalid mobile number or password' });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid mobile number or password' });
    }

    const token = jwt.sign(
      { id: user.id, mobile: user.mobile, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Signed in successfully',
      token,
      user: { id: user.id, mobile: user.mobile, name: user.name, email: user.email },
    });
  } catch (err) {
    console.error('Signin error:', err);
    res.status(500).json({ error: 'Signin failed' });
  }
});

// ─── ME (get current user) ───────────────────────────────────────────
router.get('/me', auth, async (req, res) => {
  try {
    const { data: user, error } = await supabase
      .from('users')
      .select('id, mobile, name, email, address, city, state, pincode, created_at')
      .eq('id', req.user.id)
      .single();

    if (error || !user) return res.status(404).json({ error: 'User not found' });
    res.json({ user });
  } catch (err) {
    res.status(500).json({ error: 'Failed to get user' });
  }
});

module.exports = router;
