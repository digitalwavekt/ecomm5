import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { useAuth } from '../AuthContext.jsx';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!user) return navigate('/signin');
    setAdding(true);
    try { await addToCart(product.id); setAdded(true); setTimeout(() => setAdded(false), 2000); }
    catch (e) { console.error(e); } finally { setAdding(false); }
  };

  const discount = product.compare_price ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  return (
    <Link to={'/products/' + product.slug} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card" style={{ cursor: 'pointer', position: 'relative' }}>
        {/* Image */}
        <div style={{ aspectRatio: '1', overflow: 'hidden', position: 'relative', background: '#130020' }}>
          <img src={(product.images || [])[0] || ''} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.4s', filter: 'saturate(1.1) contrast(1.05)' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.07)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
          {/* Scanline overlay */}
          <div style={{ position: 'absolute', inset: 0, background: 'repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(0,0,0,0.05) 3px, rgba(0,0,0,0.05) 4px)', pointerEvents: 'none' }} />
          {discount > 0 && (
            <div style={{ position: 'absolute', top: '10px', left: '10px', background: '#ff2dfc', color: '#0e0015', padding: '4px 10px', fontSize: '11px', fontWeight: 900, fontFamily: 'Orbitron, sans-serif', clipPath: 'polygon(0 0, calc(100% - 6px) 0, 100% 6px, 100% 100%, 6px 100%, 0 calc(100% - 6px))', boxShadow: '0 0 10px rgba(255,45,252,0.6)' }}>-{discount}%</div>
          )}
        </div>
        {/* Info */}
        <div style={{ padding: '16px' }}>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '9px', color: '#604880', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>{product.categories?.name}</div>
          <div style={{ fontFamily: 'Rajdhani, sans-serif', fontWeight: 700, fontSize: '16px', color: '#f0e6ff', marginBottom: '10px', lineHeight: 1.25 }}>{product.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '16px', fontWeight: 700, color: '#00f5ff', textShadow: '0 0 8px rgba(0,245,255,0.5)' }}>₹{product.price.toLocaleString()}</span>
              {product.compare_price && <span style={{ fontSize: '12px', color: '#604880', textDecoration: 'line-through', marginLeft: '8px' }}>₹{product.compare_price.toLocaleString()}</span>}
            </div>
            <button onClick={handleAdd} disabled={adding}
              style={{ background: added ? 'rgba(57,255,20,0.15)' : 'rgba(191,95,255,0.15)', border: '1.5px solid', borderColor: added ? '#39ff14' : '#bf5fff', color: added ? '#39ff14' : '#bf5fff', padding: '7px 14px', fontSize: '11px', fontWeight: 700, fontFamily: 'Orbitron, sans-serif', cursor: 'pointer', transition: 'all 0.2s', letterSpacing: '0.05em' }}
              onMouseEnter={e => { if (!adding && !added) { e.currentTarget.style.background = 'rgba(191,95,255,0.25)'; e.currentTarget.style.boxShadow = '0 0 12px rgba(191,95,255,0.5)'; } }}
              onMouseLeave={e => { if (!adding && !added) { e.currentTarget.style.background = 'rgba(191,95,255,0.15)'; e.currentTarget.style.boxShadow = 'none'; } }}>
              {adding ? '...' : added ? '✓ ADDED' : '+ CART'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
