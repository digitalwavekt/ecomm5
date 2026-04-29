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
    <Link to={'/products/' + product.slug} style={{ textDecoration: 'none' }}>
      <div className="card" style={{ cursor: 'pointer' }}>
        <div style={{ aspectRatio: '1', overflow: 'hidden', background: '#fef9f6', position: 'relative' }}>
          <img src={(product.images || [])[0] || ''} alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s', display: 'block' }}
            onMouseEnter={e => e.target.style.transform = 'scale(1.06)'}
            onMouseLeave={e => e.target.style.transform = 'scale(1)'} />
          {discount > 0 && (
            <span style={{ position: 'absolute', top: '12px', left: '12px', background: '#e87e6f', color: 'white', padding: '4px 12px', borderRadius: '50px', fontSize: '11px', fontWeight: 700 }}>-{discount}%</span>
          )}
          {product.is_featured && (
            <span style={{ position: 'absolute', top: '12px', right: '12px', background: 'white', color: '#e87e6f', padding: '4px 12px', borderRadius: '50px', fontSize: '11px', fontWeight: 700, border: '1.5px solid #f0c4bc' }}>✨ Pick</span>
          )}
        </div>
        <div style={{ padding: '18px' }}>
          <div style={{ fontSize: '11px', color: '#c4a09c', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{product.categories?.name}</div>
          <div style={{ fontFamily: 'Lora, serif', fontSize: '16px', color: '#3d2b28', marginBottom: '10px', lineHeight: 1.3 }}>{product.name}</div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <span style={{ fontSize: '16px', fontWeight: 700, color: '#e87e6f' }}>₹{product.price.toLocaleString()}</span>
              {product.compare_price && <span style={{ fontSize: '12px', color: '#c4a09c', textDecoration: 'line-through', marginLeft: '6px' }}>₹{product.compare_price.toLocaleString()}</span>}
            </div>
            <button onClick={handleAdd} disabled={adding}
              style={{ background: added ? '#a8d5c2' : '#fce8e4', color: added ? '#2d7a5f' : '#e87e6f', border: 'none', padding: '8px 16px', borderRadius: '50px', fontSize: '13px', fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Nunito, sans-serif' }}
              onMouseEnter={e => !adding && !added && (e.currentTarget.style.background = '#e87e6f', e.currentTarget.style.color = 'white')}
              onMouseLeave={e => !adding && !added && (e.currentTarget.style.background = '#fce8e4', e.currentTarget.style.color = '#e87e6f')}>
              {adding ? '...' : added ? '✓ Added' : '+ Bag'}
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}
