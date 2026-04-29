import { Link } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';

export default function Cart() {
  const { cart, cartTotal, updateQuantity, removeItem, cartLoading } = useCart();

  if (cartLoading) return <div style={{ textAlign: 'center', padding: '100px', color: '#5a5550' }}>Loading cart...</div>;

  if (cart.length === 0) return (
    <div style={{ textAlign: 'center', padding: '100px 20px', background: '#0a0a0a', minHeight: '80vh' }}>
      <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '32px', color: '#9a9080', marginBottom: '16px' }}>Your cart is empty</div>
      <p style={{ color: '#5a5550', marginBottom: '32px' }}>Nothing selected yet from the collection.</p>
      <Link to="/products"><button className="btn-primary">Browse Collection</button></Link>
    </div>
  );

  const shipping = cartTotal >= 500 ? 0 : 49;

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 300, color: '#f0ebe0', marginBottom: '8px' }}>Your Cart</h1>
        <div className="divider" style={{ margin: '0 0 40px' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px', alignItems: 'start' }}>
          {/* Items */}
          <div style={{ border: '1px solid #2a2520' }}>
            {cart.map((item, idx) => {
              const p = item.products;
              return (
                <div key={item.id} style={{ display: 'flex', gap: '20px', padding: '24px', borderBottom: idx < cart.length - 1 ? '1px solid #1a1a1a' : 'none', alignItems: 'center' }}>
                  <img src={(p?.images || [])[0] || ''} alt={p?.name} style={{ width: '80px', height: '80px', objectFit: 'cover', border: '1px solid #2a2520' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '18px', color: '#f0ebe0', marginBottom: '4px' }}>{p?.name}</div>
                    <div style={{ fontSize: '13px', color: '#c9a84c' }}>₹{p?.price?.toLocaleString()}</div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #2a2520' }}>
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} style={{ width: '32px', height: '32px', background: 'transparent', border: 'none', color: '#c9a84c', cursor: 'pointer' }}>−</button>
                    <span style={{ width: '32px', textAlign: 'center', color: '#f0ebe0', fontSize: '14px' }}>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} style={{ width: '32px', height: '32px', background: 'transparent', border: 'none', color: '#c9a84c', cursor: 'pointer' }}>+</button>
                  </div>
                  <div style={{ width: '80px', textAlign: 'right', color: '#f0ebe0', fontSize: '14px' }}>₹{((p?.price || 0) * item.quantity).toLocaleString()}</div>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', color: '#5a5550', cursor: 'pointer', fontSize: '18px' }}
                    onMouseEnter={e => e.target.style.color = '#cf6679'}
                    onMouseLeave={e => e.target.style.color = '#5a5550'}>×</button>
                </div>
              );
            })}
          </div>

          {/* Summary */}
          <div style={{ background: '#111', border: '1px solid #2a2520', padding: '32px' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', color: '#f0ebe0', marginBottom: '24px' }}>Order Summary</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid #2a2520' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#9a9080' }}>
                <span>Subtotal</span><span>₹{cartTotal.toLocaleString()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#9a9080' }}>
                <span>Shipping</span><span style={{ color: shipping === 0 ? '#4caf70' : '#f0ebe0' }}>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '16px', color: '#f0ebe0', marginBottom: '24px', fontWeight: 500 }}>
              <span>Total</span><span style={{ color: '#c9a84c' }}>₹{(cartTotal + shipping).toLocaleString()}</span>
            </div>
            <Link to="/checkout"><button className="btn-primary" style={{ width: '100%', padding: '16px' }}>Proceed to Checkout</button></Link>
            {cartTotal < 500 && <div style={{ fontSize: '11px', color: '#5a5550', textAlign: 'center', marginTop: '12px' }}>Add ₹{(500 - cartTotal).toFixed(0)} more for free shipping</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
