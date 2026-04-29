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
      .then(([fp, cp]) => {
        setFeatured(fp.products || []);
        setCategories(cp.categories || []);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* ── Hero ── */}
      <section style={{
        minHeight: '90vh', display: 'flex', alignItems: 'center',
        background: 'radial-gradient(ellipse at 20% 50%, #1a1505 0%, #0a0a0a 60%)',
        position: 'relative', overflow: 'hidden',
      }}>
        {/* Decorative lines */}
        <div style={{ position: 'absolute', top: 0, right: '10%', width: '1px', height: '100%', background: 'linear-gradient(180deg, transparent, rgba(201,168,76,0.2), transparent)' }} />
        <div style={{ position: 'absolute', top: '30%', left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(201,168,76,0.1), transparent)' }} />

        <div className="container" style={{ zIndex: 1 }}>
          <div style={{ maxWidth: '620px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '24px' }}>
              — The Pinnacle of Refinement
            </div>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 300, lineHeight: 1.0, color: '#f0ebe0', marginBottom: '24px' }}>
              Crafted for<br />
              <span style={{ fontStyle: 'italic', color: '#c9a84c' }}>the discerning</span>
            </h1>
            <p style={{ fontSize: '14px', fontWeight: 300, color: '#9a9080', lineHeight: 1.9, marginBottom: '40px', maxWidth: '420px' }}>
              A curated selection of exceptional goods. Each piece selected for those who understand that true luxury lies in the details.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
              <Link to="/products"><button className="btn-primary">Explore Collection</button></Link>
              <Link to="/about"><button className="btn-secondary">Our Story</button></Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section style={{ padding: '80px 0', background: '#0d0d0d' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '12px' }}>Curated for You</div>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '42px', fontWeight: 300, color: '#f0ebe0' }}>Shop by Category</h2>
            <div className="divider" />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '1px', background: '#2a2520' }}>
            {categories.map(cat => (
              <Link key={cat.id} to={`/products?category=${cat.slug}`}
                style={{ textDecoration: 'none', background: '#161616', padding: '32px 24px', textAlign: 'center', transition: 'background 0.3s', display: 'block' }}
                onMouseEnter={e => e.currentTarget.style.background = '#1e1a0a'}
                onMouseLeave={e => e.currentTarget.style.background = '#161616'}>
                <div style={{ fontSize: '28px', marginBottom: '12px' }}>
                  {cat.slug === 'electronics' ? '⚡' : cat.slug === 'fashion' ? '✦' : cat.slug === 'home-kitchen' ? '◈' : cat.slug === 'sports' ? '◉' : '◇'}
                </div>
                <div style={{ fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase', color: '#c9a84c' }}>{cat.name}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section style={{ padding: '80px 0', background: '#0a0a0a' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.25em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '12px' }}>Handpicked Excellence</div>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '42px', fontWeight: 300, color: '#f0ebe0' }}>Featured Pieces</h2>
            <div className="divider" />
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', color: '#5a5550', padding: '60px' }}>Loading collection...</div>
          ) : (
            <div className="product-grid">
              {featured.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <Link to="/products"><button className="btn-secondary">View Full Collection</button></Link>
          </div>
        </div>
      </section>

      {/* ── Promise section ── */}
      <section style={{ padding: '64px 0', background: '#111', borderTop: '1px solid #1e1a0a', borderBottom: '1px solid #1e1a0a' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', textAlign: 'center' }}>
            {[
              { icon: '◈', title: 'Curated Quality', desc: 'Every item handpicked by experts' },
              { icon: '◇', title: 'Secure Payments', desc: 'Bank-grade encryption always' },
              { icon: '◉', title: 'Swift Delivery', desc: 'Free above ₹500 orders' },
              { icon: '✦', title: 'Easy Returns', desc: '7-day hassle-free returns' },
            ].map(item => (
              <div key={item.title}>
                <div style={{ fontSize: '24px', color: '#c9a84c', marginBottom: '12px' }}>{item.icon}</div>
                <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#f0ebe0', marginBottom: '6px' }}>{item.title}</div>
                <div style={{ fontSize: '12px', color: '#5a5550' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
