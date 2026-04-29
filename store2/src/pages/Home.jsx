import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api.js';
import ProductCard from '../components/ProductCard.jsx';

export default function Home() {
  const [featured, setFeatured] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.getFeatured(), api.getCategories()])
      .then(([fp, cp]) => { setFeatured(fp.products || []); setCategories(cp.categories || []); })
      .finally(() => setLoading(false));
  }, []);

  const catIcons = { electronics: '⚡', fashion: '👗', 'home-kitchen': '🏠', sports: '⚽', books: '📚' };

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)', padding: '80px 0', overflow: 'hidden' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'inline-flex', background: '#dbeafe', color: '#2563eb', padding: '6px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 600, marginBottom: '20px' }}>
              🎉 Free shipping above ₹500
            </div>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(36px, 5vw, 60px)', fontWeight: 500, color: '#0f172a', lineHeight: 1.15, marginBottom: '20px' }}>
              Everything you need,<br /><span style={{ color: '#2563eb' }}>delivered fast.</span>
            </h1>
            <p style={{ fontSize: '16px', color: '#475569', lineHeight: 1.7, marginBottom: '32px', maxWidth: '420px' }}>
              BrightMart brings you thousands of quality products across every category — at prices that make sense.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/products"><button className="btn-primary" style={{ fontSize: '15px', padding: '14px 32px' }}>Shop Now</button></Link>
              <Link to="/products?featured=true"><button className="btn-secondary" style={{ fontSize: '15px', padding: '14px 32px' }}>Top Picks</button></Link>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: '260px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', maxWidth: '400px' }}>
            {['📦 25+ Products', '🚚 Free Delivery', '↩ Easy Returns', '🔒 Secure Pay'].map((item, i) => (
              <div key={i} style={{ background: 'white', padding: '20px 16px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.06)', fontSize: '14px', fontWeight: 500, color: '#0f172a' }}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#0f172a', marginBottom: '8px' }}>Browse Categories</h2>
          <p style={{ color: '#475569', marginBottom: '32px' }}>Find exactly what you're looking for</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
            {categories.map(cat => (
              <Link key={cat.id} to={'/products?category=' + cat.slug} style={{ textDecoration: 'none' }}>
                <div style={{ background: '#f8f9fc', border: '1.5px solid #e2e8f0', borderRadius: '12px', padding: '24px 16px', textAlign: 'center', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#f8f9fc'; e.currentTarget.style.borderColor = '#e2e8f0'; }}>
                  <div style={{ fontSize: '32px', marginBottom: '10px' }}>{catIcons[cat.slug] || '📦'}</div>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#0f172a' }}>{cat.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: '60px 0', background: '#f8f9fc' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ fontFamily: 'Playfair Display, serif', fontSize: '32px', color: '#0f172a', marginBottom: '4px' }}>Featured Products</h2>
              <p style={{ color: '#475569' }}>Hand-picked top sellers across all categories</p>
            </div>
            <Link to="/products"><button className="btn-secondary">View All</button></Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', color: '#94a3b8', padding: '60px' }}>Loading products...</div>
          ) : (
            <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
          )}
        </div>
      </section>

      {/* Trust */}
      <section style={{ padding: '48px 0', background: 'white', borderTop: '1px solid #e2e8f0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '32px' }}>
            {[{ icon: '🚚', title: 'Fast Delivery', desc: '2-7 business days nationwide' }, { icon: '↩', title: 'Easy Returns', desc: '7-day hassle-free returns' }, { icon: '🔒', title: 'Secure Checkout', desc: 'Bank-grade payment security' }, { icon: '💬', title: '24/7 Support', desc: 'We\'re always here to help' }].map(item => (
              <div key={item.title} style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
                <div style={{ width: '44px', height: '44px', background: '#eff6ff', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', flexShrink: 0 }}>{item.icon}</div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px', color: '#0f172a', marginBottom: '2px' }}>{item.title}</div>
                  <div style={{ fontSize: '13px', color: '#64748b' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
