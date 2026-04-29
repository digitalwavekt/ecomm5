const express = require('express');
const supabase = require('../config/supabase');
const { auth } = require('../middleware/auth');

const router = express.Router();

// POST /api/orders — place order
router.post('/', auth, async (req, res) => {
  try {
    const { items, shipping_address, payment_method = 'cod', notes } = req.body;

    if (!items || !items.length) return res.status(400).json({ error: 'No items in order' });
    if (!shipping_address) return res.status(400).json({ error: 'Shipping address required' });

    // Validate products and calculate totals
    const productIds = items.map(i => i.product_id);
    const { data: products, error: pErr } = await supabase
      .from('products')
      .select('id, name, price, stock, images')
      .in('id', productIds);

    if (pErr) throw pErr;

    let subtotal = 0;
    const orderItems = [];
    for (const item of items) {
      const product = products.find(p => p.id === item.product_id);
      if (!product) return res.status(400).json({ error: `Product not found: ${item.product_id}` });
      if (product.stock < item.quantity) return res.status(400).json({ error: `Insufficient stock for ${product.name}` });

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;
      orderItems.push({
        product_id: product.id,
        product_name: product.name,
        product_image: (product.images || [])[0] || null,
        quantity: item.quantity,
        price: product.price,
        total: itemTotal,
      });
    }

    const shipping_charge = subtotal >= 500 ? 0 : 49;
    const total = subtotal + shipping_charge;

    // Insert order
    const { data: order, error: oErr } = await supabase
      .from('orders')
      .insert({
        user_id: req.user.id,
        store_id: req.storeId,
        subtotal,
        shipping_charge,
        total,
        shipping_address,
        payment_method,
        notes: notes || null,
      })
      .select()
      .single();

    if (oErr) throw oErr;

    // Insert order items
    const { error: itemsErr } = await supabase
      .from('order_items')
      .insert(orderItems.map(i => ({ ...i, order_id: order.id })));

    if (itemsErr) throw itemsErr;

    // Decrease stock
    for (const item of items) {
      const product = products.find(p => p.id === item.product_id);
      await supabase
        .from('products')
        .update({ stock: product.stock - item.quantity })
        .eq('id', item.product_id);
    }

    // Clear cart for this store
    await supabase
      .from('cart_items')
      .delete()
      .eq('user_id', req.user.id)
      .eq('store_id', req.storeId);

    res.status(201).json({
      message: 'Order placed successfully',
      order: { ...order, items: orderItems },
    });
  } catch (err) {
    console.error('Order error:', err);
    res.status(500).json({ error: 'Failed to place order' });
  }
});

// GET /api/orders — user's orders
router.get('/', auth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        id, status, subtotal, shipping_charge, total,
        shipping_address, payment_method, payment_status,
        store_id, created_at,
        order_items(id, product_name, product_image, quantity, price, total)
      `)
      .eq('user_id', req.user.id)
      .order('created_at', { ascending: false });

    if (error) throw error;
    res.json({ orders: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
});

// GET /api/orders/:id
router.get('/:id', auth, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('orders')
      .select(`
        id, status, subtotal, shipping_charge, total,
        shipping_address, payment_method, payment_status,
        store_id, notes, created_at,
        order_items(id, product_name, product_image, quantity, price, total)
      `)
      .eq('id', req.params.id)
      .eq('user_id', req.user.id)
      .single();

    if (error || !data) return res.status(404).json({ error: 'Order not found' });
    res.json({ order: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
});

module.exports = router;
