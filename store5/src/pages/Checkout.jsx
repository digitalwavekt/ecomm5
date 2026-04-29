import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../CartContext.jsx';
import { useAuth } from '../AuthContext.jsx';
import api from '../api.js';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || '', mobile: user?.mobile || '', address: '', city: '', state: '', pincode: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const shipping = cartTotal >= 500 ? 0 : 49;
  const total = cartTotal + shipping;

  const handle = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const items = cart.map(item => ({ product_id: item.products.id, quantity: item.quantity }));
      const { order } = await api.placeOrder({
        items,
        shipping_address: form,
        payment_method: 'cod',
      });
      await clearCart();
      navigate(`/orders`);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) { navigate('/cart'); return null; }

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 300, color: '#f0ebe0', marginBottom: '8px' }}>Checkout</h1>
        <div className="divider" style={{ margin: '0 0 40px' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '40px' }}>
          {/* Form */}
          <div style={{ background: '#111', border: '1px solid #2a2520', padding: '36px' }}>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '24px' }}>Shipping Details</div>
            {error && <div style={{ background: 'rgba(207,102,121,0.1)', border: '1px solid rgba(207,102,121,0.3)', color: '#cf6679', padding: '10px 14px', fontSize: '12px', marginBottom: '20px' }}>{error}</div>}
            <form onSubmit={submit} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {[
                { label: 'Full Name', name: 'name', col: '1/-1' },
                { label: 'Mobile', name: 'mobile' },
                { label: 'Pincode', name: 'pincode' },
                { label: 'Address', name: 'address', col: '1/-1' },
                { label: 'City', name: 'city' },
                { label: 'State', name: 'state' },
              ].map(f => (
                <div key={f.name} style={{ gridColumn: f.col || 'auto' }}>
                  <label style={{ display: 'block', fontSize: '10px', letterSpacing: '0.1em', textTransform: 'uppercase', color: '#9a9080', marginBottom: '6px' }}>{f.label}</label>
                  <input className="input" name={f.name} value={form[f.name]} onChange={handle} required />
                </div>
              ))}
              <div style={{ gridColumn: '1/-1', marginTop: '8px' }}>
                <button className="btn-primary" type="submit" disabled={loading} style={{ width: '100%', padding: '16px' }}>
                  {loading ? 'Placing Order...' : `Place Order · ₹${total.toLocaleString()}`}
                </button>
                <p style={{ fontSize: '11px', color: '#5a5550', marginTop: '10px', textAlign: 'center' }}>Cash on Delivery · Secure & Safe</p>
              </div>
            </form>
          </div>

          {/* Summary */}
          <div style={{ background: '#111', border: '1px solid #2a2520', padding: '32px', height: 'fit-content' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '20px', color: '#f0ebe0', marginBottom: '20px' }}>Order Items</div>
            {cart.map(item => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#9a9080', marginBottom: '10px' }}>
                <span>{item.products?.name} × {item.quantity}</span>
                <span>₹{((item.products?.price || 0) * item.quantity).toLocaleString()}</span>
              </div>
            ))}
            <div style={{ borderTop: '1px solid #2a2520', marginTop: '16px', paddingTop: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9a9080', fontSize: '13px', marginBottom: '8px' }}>
                <span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#c9a84c', fontSize: '16px', fontWeight: 500 }}>
                <span>Total</span><span>₹{total.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
