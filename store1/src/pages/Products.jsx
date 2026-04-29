import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('created_at');

  const category = params.get('category') || '';
  const search = params.get('search') || '';

  useEffect(() => {
    api.getCategories().then(({ categories }) => setCategories(categories || []));
  }, []);

  useEffect(() => {
    setLoading(true);
    const q = {};
    if (category) q.category = category;
    if (search) q.search = search;
    if (sort) q.sort = sort;
    api.getProducts(q)
      .then(({ products }) => setProducts(products || []))
      .finally(() => setLoading(false));
  }, [category, search, sort]);

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh' }}>
      {/* Header */}
      <div style={{ padding: '60px 0 40px', background: '#111', borderBottom: '1px solid #2a2520', textAlign: 'center' }}>
        <div className="container">
          <div style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '8px' }}>Discover</div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 300, color: '#f0ebe0' }}>
            {category ? categories.find(c => c.slug === category)?.name || 'Collection' : 'Full Collection'}
          </h1>
          <div className="divider" />
        </div>
      </div>

      <div className="container" style={{ paddingTop: '40px', paddingBottom: '80px' }}>
        {/* Filters bar */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px', marginBottom: '32px' }}>
          {/* Category pills */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              onClick={() => { params.delete('category'); setParams(params); }}
              style={{ padding: '6px 16px', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid', borderColor: !category ? '#c9a84c' : '#2a2520', color: !category ? '#c9a84c' : '#5a5550', background: 'transparent', cursor: 'pointer' }}>
              All
            </button>
            {categories.map(cat => (
              <button key={cat.id}
                onClick={() => { setParams({ category: cat.slug }); }}
                style={{ padding: '6px 16px', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', border: '1px solid', borderColor: category === cat.slug ? '#c9a84c' : '#2a2520', color: category === cat.slug ? '#c9a84c' : '#5a5550', background: 'transparent', cursor: 'pointer' }}>
                {cat.name}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select value={sort} onChange={e => setSort(e.target.value)} style={{ background: '#111', border: '1px solid #2a2520', color: '#9a9080', padding: '6px 12px', fontSize: '11px', outline: 'none' }}>
            <option value="created_at">Latest</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>

        {/* Products */}
        {loading ? (
          <div style={{ textAlign: 'center', color: '#5a5550', padding: '80px' }}>Loading collection...</div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', color: '#5a5550', padding: '80px' }}>No items found in this collection.</div>
        ) : (
          <>
            <div style={{ fontSize: '11px', color: '#5a5550', marginBottom: '16px' }}>{products.length} items</div>
            <div className="product-grid">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
