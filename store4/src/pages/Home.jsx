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

  const catColors = ['#fce8e4', '#f0e8f8', '#e8f4ee', '#fef3e2', '#e8f0fc'];

  return (
    <div>
      {/* Hero */}
      <section style={{ background: 'linear-gradient(150deg, #fff5f0 0%, #f8f0ff 50%, #f0faf5 100%)', padding: '80px 0 60px' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '60px', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '280px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'white', border: '1.5px solid #f0c4bc', borderRadius: '50px', padding: '8px 20px', fontSize: '13px', color: '#e87e6f', fontWeight: 600, marginBottom: '28px', boxShadow: '0 2px 8px rgba(232,126,111,0.1)' }}>
              🌸 Your Happy Shopping Destination
            </div>
            <h1 style={{ fontFamily: 'Lora, serif', fontSize: 'clamp(38px, 5vw, 64px)', fontWeight: 500, color: '#3d2b28', lineHeight: 1.2, marginBottom: '20px' }}>
              Beautiful things<br />for <em style={{ color: '#e87e6f' }}>beautiful lives</em>
            </h1>
            <p style={{ fontSize: '16px', color: '#8b6b67', lineHeight: 1.8, marginBottom: '36px', maxWidth: '420px' }}>
              Discover our hand-picked collection of products that bring joy to your everyday. Quality you can feel, prices you'll love.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link to="/products"><button className="btn-primary" style={{ fontSize: '15px', padding: '14px 36px' }}>Shop Now 🛍️</button></Link>
              <Link to="/products?featured=true"><button className="btn-secondary" style={{ fontSize: '15px', padding: '14px 36px' }}>Our Favourites</button></Link>
            </div>
          </div>
          {/* Floating product cards */}
          <div style={{ flex: 1, minWidth: '260px', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            {['🛍️ 25+ Products', '🚚 Free Delivery', '✨ Curated Picks', '💝 Easy Returns'].map((item, i) => (
              <div key={i} style={{ background: 'white', border: '1.5px solid #f0ddd9', borderRadius: '16px', padding: '20px', fontSize: '14px', fontWeight: 600, color: '#3d2b28', boxShadow: '0 2px 12px rgba(232,126,111,0.07)', textAlign: 'center', lineHeight: 1.5 }}>{item}</div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '36px', color: '#3d2b28', marginBottom: '4px' }}>Shop by Category</h2>
          <p style={{ color: '#8b6b67', marginBottom: '32px' }}>Find your perfect match ✨</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '16px' }}>
            {categories.map((cat, i) => (
              <Link key={cat.id} to={'/products?category=' + cat.slug} style={{ textDecoration: 'none' }}>
                <div style={{ background: catColors[i % catColors.length], border: '1.5px solid #f0ddd9', borderRadius: '16px', padding: '24px 16px', textAlign: 'center', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 8px 20px rgba(232,126,111,0.15)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}>
                  <div style={{ fontFamily: 'Lora, serif', fontSize: '14px', fontWeight: 500, color: '#3d2b28' }}>{cat.name}</div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured */}
      <section style={{ padding: '60px 0', background: '#fef9f6' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
            <div>
              <h2 style={{ fontFamily: 'Lora, serif', fontSize: '36px', color: '#3d2b28', marginBottom: '4px' }}>Our Favourites</h2>
              <p style={{ color: '#8b6b67' }}>Thoughtfully curated just for you 🌸</p>
            </div>
            <Link to="/products"><button className="btn-secondary">See All →</button></Link>
          </div>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '60px', color: '#c4a09c', fontSize: '16px' }}>Loading beautiful things... 🌸</div>
          ) : (
            <div className="product-grid">{featured.map(p => <ProductCard key={p.id} product={p} />)}</div>
          )}
        </div>
      </section>

      {/* Why Petal */}
      <section style={{ padding: '56px 0', background: 'white' }}>
        <div className="container">
          <h2 style={{ fontFamily: 'Lora, serif', fontSize: '32px', color: '#3d2b28', textAlign: 'center', marginBottom: '40px' }}>Why choose Petal? 💕</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
            {[{ emoji: '✨', title: 'Curated Quality', desc: 'Every item personally reviewed' }, { emoji: '🚚', title: 'Fast & Free', desc: 'Free shipping above ₹500' }, { emoji: '💝', title: 'Easy Returns', desc: '7-day no-fuss returns' }, { emoji: '🔒', title: 'Safe Payments', desc: 'Secure & encrypted checkout' }].map(item => (
              <div key={item.title} style={{ textAlign: 'center', padding: '28px 20px', background: '#fef9f6', borderRadius: '20px', border: '1px solid #f0ddd9' }}>
                <div style={{ fontSize: '32px', marginBottom: '12px' }}>{item.emoji}</div>
                <div style={{ fontFamily: 'Lora, serif', fontSize: '16px', color: '#3d2b28', marginBottom: '6px' }}>{item.title}</div>
                <div style={{ fontSize: '13px', color: '#8b6b67' }}>{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
