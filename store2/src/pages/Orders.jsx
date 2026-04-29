import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import api from '../api.js';

const STATUS_COLORS = { pending: '#c9a84c', confirmed: '#4caf70', shipped: '#4a9eff', delivered: '#4caf70', cancelled: '#cf6679' };

export default function Orders() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return navigate('/signin');
    api.getOrders().then(({ orders }) => setOrders(orders || [])).finally(() => setLoading(false));
  }, [user]);

  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container">
        <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 300, color: '#f0ebe0', marginBottom: '8px' }}>Your Orders</h1>
        <div className="divider" style={{ margin: '0 0 40px' }} />

        {loading ? (
          <div style={{ color: '#5a5550', textAlign: 'center', padding: '60px' }}>Loading orders...</div>
        ) : orders.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', color: '#5a5550' }}>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', marginBottom: '16px' }}>No orders yet</div>
            <button className="btn-primary" onClick={() => navigate('/products')}>Start Shopping</button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {orders.map(order => (
              <div key={order.id} style={{ background: '#111', border: '1px solid #2a2520', padding: '24px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', flexWrap: 'wrap', gap: '12px', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '11px', letterSpacing: '0.1em', color: '#5a5550', textTransform: 'uppercase', marginBottom: '4px' }}>Order ID</div>
                    <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px', color: '#f0ebe0' }}>{order.id.slice(0, 8).toUpperCase()}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '11px', color: STATUS_COLORS[order.status] || '#c9a84c', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: '4px' }}>{order.status}</div>
                    <div style={{ fontSize: '13px', color: '#9a9080' }}>{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</div>
                  </div>
                </div>
                <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '16px' }}>
                  {(order.order_items || []).map(item => (
                    <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: '#9a9080', marginBottom: '6px' }}>
                      <span>{item.product_name} × {item.quantity}</span>
                      <span>₹{item.total?.toLocaleString()}</span>
                    </div>
                  ))}
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px', paddingTop: '12px', borderTop: '1px solid #1a1a1a' }}>
                    <span style={{ fontSize: '12px', color: '#5a5550' }}>Total</span>
                    <span style={{ color: '#c9a84c', fontWeight: 500 }}>₹{order.total?.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
