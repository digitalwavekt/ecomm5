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
    try {
      await addToCart(product.id);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (e) {
      console.error(e);
    } finally {
      setAdding(false);
    }
  };

  const discount = product.compare_price
    ? Math.round((1 - product.price / product.compare_price) * 100)
    : 0;

  return (
    <Link to={`/products/${product.slug}`} style={{ textDecoration: 'none', display: 'block' }}>
      <div className="card" style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer' }}
        onMouseEnter={e => {
          e.currentTarget.querySelector('.overlay').style.opacity = '1';
          e.currentTarget.querySelector('.product-img').style.transform = 'scale(1.05)';
        }}
        onMouseLeave={e => {
          e.currentTarget.querySelector('.overlay').style.opacity = '0';
          e.currentTarget.querySelector('.product-img').style.transform = 'scale(1)';
        }}>

        {/* Image */}
        <div style={{ aspectRatio: '1', overflow: 'hidden', background: '#161616' }}>
          <img className="product-img"
            src={(product.images || [])[0] || 'https://via.placeholder.com/400x400/161616/c9a84c?text=LUXE'}
            alt={product.name}
            style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease', display: 'block' }}
          />
        </div>

        {/* Discount badge */}
        {discount > 0 && (
          <div style={{
            position: 'absolute', top: '12px', left: '12px',
            background: '#c9a84c', color: '#0a0a0a',
            padding: '2px 8px', fontSize: '10px', fontWeight: 600, letterSpacing: '0.05em',
          }}>
            -{discount}%
          </div>
        )}

        {/* Hover overlay with Add to Cart */}
        <div className="overlay" style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'rgba(10,10,10,0.9)', padding: '16px',
          opacity: 0, transition: 'opacity 0.3s',
        }}>
          <button className="btn-primary" style={{ width: '100%' }} onClick={handleAdd} disabled={adding}>
            {adding ? 'Adding...' : added ? '✓ Added' : 'Add to Cart'}
          </button>
        </div>

        {/* Info */}
        <div style={{ padding: '16px', background: '#161616' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.1em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '4px' }}>
            {product.categories?.name || 'Collection'}
          </div>
          <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '17px', fontWeight: 400, color: '#f0ebe0', marginBottom: '8px', lineHeight: 1.3 }}>
            {product.name}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '15px', fontWeight: 500, color: '#c9a84c' }}>₹{product.price.toLocaleString()}</span>
            {product.compare_price && (
              <span style={{ fontSize: '12px', color: '#5a5550', textDecoration: 'line-through' }}>₹{product.compare_price.toLocaleString()}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
