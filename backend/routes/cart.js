const express = require('express');
const supabase = require('../config/supabase');
const { auth } = require('../middleware/auth');

const router = express.Router();

// GET /api/cart
router.get('/', auth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        id, quantity,
        products(id, name, slug, price, compare_price, images, stock)
      `)
      .eq('user_id', req.user.id)
      .eq('store_id', req.storeId);

    if (error) throw error;
    res.json({ cart: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// POST /api/cart — add or update item
router.post('/', auth, async (req, res) => {
  try {
    const { product_id, quantity = 1 } = req.body;
    if (!product_id) return res.status(400).json({ error: 'product_id required' });

    // Check stock
    const { data: product } = await supabase
      .from('products')
      .select('id, stock')
      .eq('id', product_id)
      .single();

    if (!product) return res.status(404).json({ error: 'Product not found' });

    // Upsert cart item
    const { data, error } = await supabase
      .from('cart_items')
      .upsert(
        { user_id: req.user.id, product_id, quantity, store_id: req.storeId },
        { onConflict: 'user_id,product_id,store_id' }
      )
      .select()
      .single();

    if (error) throw error;
    res.json({ message: 'Cart updated', item: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// PATCH /api/cart/:id — update quantity
router.patch('/:id', auth, async (req, res) => {
  try {
    const { quantity } = req.body;
    if (!quantity || quantity < 1) {
      // Remove if quantity <= 0
      await supabase.from('cart_items').delete().eq('id', req.params.id).eq('user_id', req.user.id);
      return res.json({ message: 'Item removed' });
    }

    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .select()
      .single();

    if (error) throw error;
    res.json({ message: 'Quantity updated', item: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update cart' });
  }
});

// DELETE /api/cart/:id
router.delete('/:id', auth, async (req, res) => {
  try {
    await supabase.from('cart_items').delete().eq('id', req.params.id).eq('user_id', req.user.id);
    res.json({ message: 'Item removed' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to remove item' });
  }
});

// DELETE /api/cart — clear cart
router.delete('/', auth, async (req, res) => {
  try {
    await supabase.from('cart_items').delete().eq('user_id', req.user.id).eq('store_id', req.storeId);
    res.json({ message: 'Cart cleared' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to clear cart' });
  }
});

module.exports = router;
