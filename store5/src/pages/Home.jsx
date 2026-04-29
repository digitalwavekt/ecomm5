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
      <section style={{ minHeight: '88vh', display: 'flex', alignItems: 'center', background: 'radial-gradient(ellipse at 30% 50%, #200040 0%, #0e0015 65%)', position: 'relative', overflow: 'hidden' }}>
        {/* Grid lines */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(191,95,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(191,95,255,0.06) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />
        {/* Glow orbs */}
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(191,95,255,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '10%', right: '10%', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(0,245,255,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />

        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'inline-block', border: '1.5px solid rgba(0,245,255,0.4)', padding: '6px 18px', fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#00f5ff', letterSpacing: '0.15em', marginBottom: '28px', boxShadow: '0 0 12px rgba(0,245,255,0.2)' }}>
            ◈ LEVEL UP YOUR SHOPPING ◈
          </div>
          <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontSize: 'clamp(36px, 7vw, 80px)', fontWeight: 900, lineHeight: 1.05, marginBottom: '12px' }}>
            <span style={{ background: 'linear-gradient(135deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>SHOP THE</span><br />
            <span style={{ color: '#00f5ff', textShadow: '0 0 30px rgba(0,245,255,0.5)' }}>FUTURE.</span>
          </h1>
          <div style={{ width: '100px', height: '3px', background: 'linear-gradient(90deg, #bf5fff, #ff2dfc, #00f5ff)', marginBottom: '28px', boxShadow: '0 0 10px rgba(191,95,255,0.5)' }} />
          <p style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '17px', fontWeight: 500, color: '#a080c0', lineHeight: 1.7, maxWidth: '440px', marginBottom: '40px' }}>
            RetroZone brings you premium products wrapped in neon glory. From electronics to fashion — all the good stuff, none of the noise.
          </p>
          <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
            <Link to="/products"><button className="btn-primary" style={{ padding: '14px 40px', fontSize: '13px' }}>SHOP NOW</button></Link>
            <Link to="/products?featured=true"><button className="btn-secondary" style={{ padding: '12px 38px', fontSize: '13px' }}>TOP PICKS</button></Link>
          </div>
        </div>

        {/* Decorative big text */}
        <div style={{ position: 'absolute', right: '-20px', bottom: '-30px', fontFamily: 'Orbitron, sans-serif', fontSize: '200px', fontWeight: 900, color: 'rgba(191,95,255,0.04)', lineHeight: 1, userSelect: 'none', pointerEvents: 'none', letterSpacing: '-5px' }}>RZ</div>
      </section>

      {/* Categories */}
      <section style={{ padding: '64px 0', background: '#0a0010', borderTop: '1px solid #1a0030' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '16px', marginBottom: '32px' }}>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 700, color: '#f0e6ff' }}>CATEGORIES</div>
            <div style={{ flex: 1, height: '1px', background: 'linear-gradient(90deg, rgba(191,95,255,0.5), transparent)', marginBottom: '8px' }} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: '12px' }}>
            {categories.map((cat, i) => {
              const colors = ['#bf5fff', '#ff2dfc', '#00f5ff', '#ffef00', '#39ff14'];
              const c = colors[i % colors.length];
              return (
                <Link key={cat.id} to={'/products?category=' + cat.slug} style={{ textDecoration: 'none' }}>
                  <div style={{ background: '#130020', border: '1.5px solid rgba(191,95,255,0.2)', padding: '22px 18px', transition: 'all 0.2s', cursor: 'pointer' }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = c; e.currentTarget.style.boxShadow = `0 0 14px ${c}40`; e.currentTarget.style.background = '#1a0030'; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(191,95,255,0.2)'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.background = '#130020'; }}>
                    <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', fontWeight: 700, color: c, textTransform: 'uppercase', letterSpacing: '0.08em', textShadow: `0 0 8px ${c}80` }}>{cat.name}</div>
                    <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '20px', color: '#604880', marginTop: '6px' }}>→</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: '64px 0', background: '#0e0015' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', color: '#ff2dfc', letterSpacing: '0.15em', marginBottom: '6px', textShadow: '0 0 8px rgba(255,45,252,0.5)' }}>◈ HAND-PICKED ◈</div>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 700, color: '#f0e6ff' }}>FEATURED DROPS</div>
            </div>
            <Link to="/products"><button className="btn-secondary" style={{ fontSize: '11px', padding: '10px 24px' }}>ALL PRODUCTS →</button></Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', fontFamily: 'Orbitron, sans-serif', fontSize: '12px', color: '#604880', letterSpacing: '0.1em' }}>LOADING...</div>
          ) : (
            <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section style={{ padding: '40px 0', background: 'linear-gradient(90deg, #0a0010, #130020, #0a0010)', borderTop: '1px solid #1a0030', borderBottom: '1px solid #1a0030' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '24px', textAlign: 'center' }}>
            {[['25+', 'PRODUCTS', '#bf5fff'], ['FREE', 'SHIP ₹500+', '#00f5ff'], ['7-DAY', 'RETURNS', '#ff2dfc'], ['24/7', 'SUPPORT', '#39ff14']].map(([val, label, color]) => (
              <div key={label}>
                <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '28px', fontWeight: 900, color, textShadow: `0 0 12px ${color}60`, marginBottom: '4px' }}>{val}</div>
                <div style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '12px', fontWeight: 700, color: '#604880', letterSpacing: '0.1em' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
