import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useCart } from '../CartContext.jsx';

export default function Navbar() {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <header style={{ background: '#000', borderBottom: '3px solid #e8ff00', position: 'sticky', top: 0, zIndex: 100 }}>
      <div style={{ background: '#e8ff00', padding: '6px 0', textAlign: 'center' }}>
        <span style={{ fontSize: '11px', fontWeight: 900, letterSpacing: '0.1em', color: '#000', fontFamily: 'Inter, sans-serif', textTransform: 'uppercase' }}>
          ⚡ MEGA DEALS — Free shipping on ₹500+ orders ⚡
        </span>
      </div>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '36px', color: '#e8ff00', letterSpacing: '0.05em', lineHeight: 1 }}>VOLT</span>
        </Link>
        <nav style={{ display: 'flex', gap: '0', alignItems: 'center' }}>
          {[['/', 'HOME'], ['/products', 'SHOP'], ['/about', 'ABOUT']].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '8px 16px', fontSize: '12px', fontWeight: 700, color: '#888', textDecoration: 'none', letterSpacing: '0.1em', transition: 'color 0.15s' }}
              onMouseEnter={e => e.currentTarget.style.color = '#e8ff00'}
              onMouseLeave={e => e.currentTarget.style.color = '#888'}>{label}</Link>
          ))}
        </nav>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {user ? (
            <>
              <Link to="/orders" style={{ fontSize: '12px', fontWeight: 700, color: '#888', textDecoration: 'none', letterSpacing: '0.05em' }}
                onMouseEnter={e => e.target.style.color = '#e8ff00'} onMouseLeave={e => e.target.style.color = '#888'}>ORDERS</Link>
              <button onClick={() => { signout(); navigate('/'); }} style={{ background: 'none', border: 'none', fontSize: '12px', fontWeight: 700, color: '#ff2b2b', cursor: 'pointer', letterSpacing: '0.05em', fontFamily: 'Inter, sans-serif' }}>LOGOUT</button>
            </>
          ) : (
            <>
              <Link to="/signin" style={{ fontSize: '12px', fontWeight: 700, color: '#888', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#e8ff00'} onMouseLeave={e => e.target.style.color = '#888'}>SIGN IN</Link>
              <Link to="/signup"><button className="btn-primary" style={{ padding: '8px 16px', fontSize: '11px' }}>JOIN</button></Link>
            </>
          )}
          <Link to="/cart" style={{ position: 'relative', textDecoration: 'none', background: '#e8ff00', width: '40px', height: '40px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2.5"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cartCount > 0 && <span style={{ position: 'absolute', top: '-5px', right: '-5px', background: '#ff2b2b', color: 'white', width: '18px', height: '18px', borderRadius: '50%', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
