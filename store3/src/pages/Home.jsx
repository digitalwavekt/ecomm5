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

  return (
    <div>
      {/* Hero */}
      <section style={{ background: '#0d0d0d', minHeight: '85vh', display: 'flex', alignItems: 'center', position: 'relative', overflow: 'hidden' }}>
        {/* Grid background */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(#1a1a1a 1px, transparent 1px), linear-gradient(90deg, #1a1a1a 1px, transparent 1px)', backgroundSize: '40px 40px', opacity: 0.4 }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', background: '#e8ff00', padding: '4px 12px', fontFamily: 'Space Mono, monospace', fontSize: '11px', fontWeight: 700, color: '#000', marginBottom: '24px', letterSpacing: '0.05em' }}>
            [ NEW ARRIVALS LIVE ]
          </div>
          <h1 style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: 'clamp(72px, 14vw, 160px)', lineHeight: 0.9, color: '#f5f5f5', marginBottom: '8px' }}>
            SHOP<br /><span style={{ color: '#e8ff00', WebkitTextStroke: '2px #e8ff00' }}>BOLD.</span>
          </h1>
          <div style={{ width: '120px', height: '4px', background: '#e8ff00', marginBottom: '32px' }} />
          <p style={{ fontFamily: 'Space Mono, monospace', fontSize: '13px', color: '#666', lineHeight: 1.8, maxWidth: '380px', marginBottom: '40px' }}>
            // No filters. No noise.<br />
            // Just the best products<br />
            // at prices that hit hard.
          </p>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <Link to="/products"><button className="btn-primary" style={{ padding: '14px 40px', fontSize: '14px' }}>SHOP NOW</button></Link>
            <Link to="/products?featured=true"><button className="btn-secondary" style={{ padding: '12px 38px', fontSize: '14px' }}>TOP PICKS</button></Link>
          </div>
        </div>
        <div style={{ position: 'absolute', right: '-40px', bottom: '-40px', fontFamily: 'Bebas Neue, sans-serif', fontSize: '280px', color: '#161616', lineHeight: 1, userSelect: 'none', pointerEvents: 'none' }}>VOLT</div>
      </section>

      {/* Categories */}
      <section style={{ background: '#111', padding: '60px 0', borderTop: '2px solid #1a1a1a' }}>
        <div className="container">
          <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '48px', color: '#f5f5f5', marginBottom: '6px' }}>BROWSE</div>
          <div style={{ width: '60px', height: '3px', background: '#e8ff00', marginBottom: '32px' }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '2px', background: '#1a1a1a' }}>
            {categories.map(cat => (
              <Link key={cat.id} to={'/products?category=' + cat.slug} style={{ textDecoration: 'none' }}>
                <div style={{ background: '#111', padding: '24px 20px', transition: 'all 0.15s', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#e8ff00'; e.currentTarget.querySelector('.clabel').style.color = '#000'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#111'; e.currentTarget.querySelector('.clabel').style.color = '#888'; }}>
                  <div className="clabel" style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', fontWeight: 700, color: '#888', textTransform: 'uppercase', letterSpacing: '0.1em', transition: 'color 0.15s' }}>{cat.name}</div>
                  <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '28px', color: '#f5f5f5', marginTop: '4px' }}>→</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: '60px 0', background: '#0d0d0d' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#e8ff00', marginBottom: '4px' }}>// HOT RIGHT NOW</div>
              <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '52px', color: '#f5f5f5', lineHeight: 1 }}>FEATURED</div>
            </div>
            <Link to="/products"><button className="btn-secondary">ALL PRODUCTS →</button></Link>
          </div>
          {loading ? (
            <div style={{ fontFamily: 'Space Mono, monospace', color: '#333', padding: '60px 0', textAlign: 'center', fontSize: '12px' }}>// loading products...</div>
          ) : (
            <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
          )}
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: '#e8ff00', padding: '24px 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '24px', textAlign: 'center' }}>
            {[['25+', 'Products'], ['FREE', 'Shipping ₹500+'], ['7-DAY', 'Easy Returns'], ['24/7', 'Support']].map(([val, label]) => (
              <div key={label}>
                <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', color: '#000', lineHeight: 1 }}>{val}</div>
                <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#333', marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
