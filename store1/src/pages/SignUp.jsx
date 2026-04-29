import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';

export default function SignUp() {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', mobile: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    if (form.password !== form.confirm) return setError('Passwords do not match');
    if (!/^[6-9]\d{9}$/.test(form.mobile)) return setError('Enter a valid 10-digit mobile number');
    setLoading(true);
    try {
      await signup(form.mobile, form.password, form.name, form.email);
      navigate('/');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', padding: '40px 16px' }}>
      <div style={{ width: '100%', maxWidth: '440px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', fontWeight: 300, color: '#f0ebe0', letterSpacing: '0.1em' }}>LUXE NOIR</div>
          <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: '#c9a84c', textTransform: 'uppercase' }}>Create Account</div>
          <div className="divider" />
        </div>

        <div style={{ background: '#111', border: '1px solid #2a2520', padding: '40px' }}>
          {error && (
            <div style={{ background: 'rgba(207,102,121,0.1)', border: '1px solid rgba(207,102,121,0.3)', color: '#cf6679', padding: '10px 14px', fontSize: '12px', marginBottom: '20px' }}>
              {error}
            </div>
          )}

          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name' },
              { label: 'Mobile Number', name: 'mobile', type: 'tel', placeholder: '10-digit mobile number' },
              { label: 'Email (Optional)', name: 'email', type: 'email', placeholder: 'your@email.com' },
              { label: 'Password', name: 'password', type: 'password', placeholder: 'Minimum 6 characters' },
              { label: 'Confirm Password', name: 'confirm', type: 'password', placeholder: 'Repeat your password' },
            ].map(field => (
              <div key={field.name}>
                <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#9a9080', marginBottom: '6px' }}>
                  {field.label}
                </label>
                <input
                  className="input"
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handle}
                  placeholder={field.placeholder}
                  required={field.name !== 'email'}
                />
              </div>
            ))}

            <button className="btn-primary" type="submit" disabled={loading} style={{ marginTop: '8px' }}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </button>
          </form>

          <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '12px', color: '#5a5550' }}>
            Already have an account?{' '}
            <Link to="/signin" style={{ color: '#c9a84c' }}>Sign In</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
