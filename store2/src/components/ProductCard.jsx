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
    catch (e) { console.error(e); }
    finally { setAdding(false); }
  };

  const discount = product.compare_price ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  return (
    <Link to={'/products/' + product.slug} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ overflow: 'hidden', position: 'relative', cursor: 'pointer' }}>
        <div style={{ aspectRatio: '1', overflow: 'hidden', background: '#f8f9fc', position: 'relative' }}>
          <img src={(product.images || [])[0] || 'https://via.placeholder.com/400x400/f8f9fc/2563eb?text=Product'}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease', display: 'block' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
          {discount > 0 && (
            <span style={{ position: 'absolute', top: '12px', left: '12px', background: '#f97316', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 700 }}>-{discount}%</span>
          )}
          {product.is_featured && (
            <span style={{ position: 'absolute', top: '12px', right: '12px', background: '#2563eb', color: 'white', padding: '4px 10px', borderRadius: '20px', fontSize: '11px', fontWeight: 600 }}>Featured</span>
          )}
        </div>
        <div style={{ padding: '16px' }}>
          <div style={{ fontSize: '11px', color: '#94a3b8', fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{product.categories?.name}</div>
          <div style={{ fontSize: '15px', fontWeight: 500, color: '#0f172a', marginBottom: '10px', lineHeight: 1.3 }}>{product.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#2563eb' }}>₹{product.price.toLocaleString()}</span>
              {product.compare_price && <span style={{ fontSize: '12px', color: '#94a3b8', textDecoration: 'line-through' }}>₹{product.compare_price.toLocaleString()}</span>}
            </div>
            <button onClick={handleAdd} disabled={adding}
              style={{ background: added ? '#16a34a' : '#2563eb', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '6px', fontSize: '13px', fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'DM Sans, sans-serif' }}>
              {adding ? '...' : added ? '✓' : '+ Cart'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
