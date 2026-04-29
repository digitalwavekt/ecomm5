const express = require('express');
const supabase = require('../config/supabase');

const router = express.Router();

// GET /api/products — with filters
router.get('/', async (req, res) => {
  try {
    const { category, search, featured, limit = 20, offset = 0, sort = 'created_at' } = req.query;

    let query = supabase
      .from('products')
      .select(`
        id, name, slug, description, price, compare_price,
        images, stock, tags, is_featured, sku,
        categories(id, name, slug)
      `)
      .eq('is_active', true)
      .range(Number(offset), Number(offset) + Number(limit) - 1);

    if (category) {
      // join on category slug
      const { data: cat } = await supabase
        .from('categories')
        .select('id')
        .eq('slug', category)
        .single();
      if (cat) query = query.eq('category_id', cat.id);
    }

    if (featured === 'true') query = query.eq('is_featured', true);

    if (search) query = query.ilike('name', `%${search}%`);

    if (sort === 'price_asc') query = query.order('price', { ascending: true });
    else if (sort === 'price_desc') query = query.order('price', { ascending: false });
    else query = query.order('created_at', { ascending: false });

    const { data, error, count } = await query;
    if (error) throw error;

    res.json({ products: data, total: count || data.length });
  } catch (err) {
    console.error('Products error:', err);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

// GET /api/products/:slug
router.get('/:slug', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select(`
        id, name, slug, description, price, compare_price,
        images, stock, tags, is_featured, sku,
        categories(id, name, slug)
      `)
      .eq('slug', req.params.slug)
      .eq('is_active', true)
      .single();

    if (error || !data) return res.status(404).json({ error: 'Product not found' });
    res.json({ product: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

// GET /api/products/featured/list
router.get('/featured/list', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('products')
      .select('id, name, slug, price, compare_price, images, is_featured')
      .eq('is_featured', true)
      .eq('is_active', true)
      .limit(8);

    if (error) throw error;
    res.json({ products: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch featured products' });
  }
});

// GET /api/products/categories/all
router.get('/categories/all', async (req, res) => {
  try {
    const { data, error } = await supabase
      .from('categories')
      .select('id, name, slug, image_url')
      .order('name');

    if (error) throw error;
    res.json({ categories: data });
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch categories' });
  }
});

module.exports = router;
