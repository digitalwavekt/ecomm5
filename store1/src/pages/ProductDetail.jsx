// ProductDetail.jsx
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../api.js';
import { useCart } from '../CartContext.jsx';
import { useAuth } from '../AuthContext.jsx';

export function ProductDetail() {
  const { slug } = useParams();
  const { addToCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    api.getProduct(slug).then(({ product }) => setProduct(product)).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div style={{ textAlign: 'center', padding: '100px', color: '#5a5550' }}>Loading...</div>;
  if (!product) return <div style={{ textAlign: 'center', padding: '100px', color: '#5a5550' }}>Product not found</div>;

  const discount = product.compare_price ? Math.round((1 - product.price / product.compare_price) * 100) : 0;

  const handleAdd = async () => {
    if (!user) return navigate('/signin');
    setAdding(true);
    try { await addToCart(product.id, qty); navigate('/cart'); }
    catch (e) { alert(e.message); }
    finally { setAdding(false); }
  };

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '60px', alignItems: 'start' }}>
          {/* Image */}
          <div style={{ border: '1px solid #2a2520', overflow: 'hidden' }}>
            <img src={(product.images || [])[0] || 'https://via.placeholder.com/600x600/161616/c9a84c?text=LUXE'}
              alt={product.name} style={{ width: '100%', aspectRatio: '1', objectFit: 'cover', display: 'block' }} />
          </div>

          {/* Info */}
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '12px' }}>
              {product.categories?.name}
            </div>
            <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '40px', fontWeight: 300, color: '#f0ebe0', lineHeight: 1.2, marginBottom: '24px' }}>
              {product.name}
            </h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
              <span style={{ fontSize: '28px', fontWeight: 500, color: '#c9a84c' }}>₹{product.price.toLocaleString()}</span>
              {product.compare_price && <span style={{ fontSize: '18px', color: '#5a5550', textDecoration: 'line-through' }}>₹{product.compare_price.toLocaleString()}</span>}
              {discount > 0 && <span style={{ background: '#c9a84c', color: '#0a0a0a', padding: '2px 8px', fontSize: '11px', fontWeight: 600 }}>{discount}% OFF</span>}
            </div>
            <div className="divider" style={{ margin: '0 0 24px', textAlign: 'left' }} />
            <p style={{ fontSize: '14px', color: '#9a9080', lineHeight: 1.8, marginBottom: '32px' }}>{product.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.1em', color: '#5a5550', textTransform: 'uppercase' }}>Qty:</span>
              <div style={{ display: 'flex', border: '1px solid #2a2520' }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={{ width: '36px', height: '36px', background: 'transparent', border: 'none', color: '#c9a84c', cursor: 'pointer', fontSize: '18px' }}>−</button>
                <span style={{ width: '40px', textAlign: 'center', lineHeight: '36px', color: '#f0ebe0', fontSize: '14px' }}>{qty}</span>
                <button onClick={() => setQty(Math.min(product.stock, qty + 1))} style={{ width: '36px', height: '36px', background: 'transparent', border: 'none', color: '#c9a84c', cursor: 'pointer', fontSize: '18px' }}>+</button>
              </div>
              <span style={{ fontSize: '11px', color: '#5a5550' }}>{product.stock} in stock</span>
            </div>
            <button className="btn-primary" onClick={handleAdd} disabled={adding || product.stock === 0} style={{ width: '100%', padding: '16px' }}>
              {product.stock === 0 ? 'Out of Stock' : adding ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
