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
      <div className="card" style={{ position: 'relative', cursor: 'pointer', background: '#141414' }}>
        <div style={{ aspectRatio: '1', overflow: 'hidden', position: 'relative' }}>
          <img src={(product.images || [])[0] || ''} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.3s', display: 'block', filter: 'grayscale(20%) contrast(1.05)' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.08)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
          {discount > 0 && (
            <div style={{ position: 'absolute', top: 0, left: 0, background: '#e8ff00', color: '#000', padding: '6px 12px', fontWeight: 900, fontSize: '13px', fontFamily: 'Inter, sans-serif' }}>-{discount}%</div>
          )}
        </div>
        <div style={{ padding: '14px' }}>
          <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '9px', color: '#666', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>{product.categories?.name || 'PRODUCT'}</div>
          <div style={{ fontWeight: 700, fontSize: '15px', color: '#f5f5f5', marginBottom: '10px', lineHeight: 1.25 }}>{product.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '18px', fontWeight: 900, color: '#e8ff00', fontFamily: 'Inter, sans-serif' }}>₹{product.price.toLocaleString()}</span>
              {product.compare_price && <span style={{ fontSize: '12px', color: '#444', textDecoration: 'line-through', marginLeft: '8px' }}>₹{product.compare_price.toLocaleString()}</span>}
            </div>
            <button onClick={handleAdd} disabled={adding}
              style={{ background: added ? '#00cc44' : '#e8ff00', color: '#000', border: 'none', padding: '8px 16px', fontSize: '11px', fontWeight: 900, cursor: 'pointer', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase', letterSpacing: '0.05em', transition: 'all 0.15s' }}>
              {adding ? '...' : added ? '✓' : '+CART'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
