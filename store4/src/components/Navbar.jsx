import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useCart } from '../CartContext.jsx';

export default function Navbar() {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <header style={{ background: 'white', borderBottom: '1px solid #f0ddd9', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 2px 12px rgba(232,126,111,0.06)' }}>
      <div style={{ background: 'linear-gradient(90deg, #fce8e4, #f0e8f8, #e8f4ee)', padding: '7px 0', textAlign: 'center' }}>
        <span style={{ fontSize: '12px', fontWeight: 600, color: '#e87e6f', fontFamily: 'Nunito, sans-serif' }}>
          🌸 Free shipping on orders over ₹500 · Easy 7-day returns 🌸
        </span>
      </div>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '68px' }}>
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <span style={{ fontSize: '24px' }}>🌸</span>
          <span style={{ fontFamily: 'Lora, serif', fontSize: '24px', fontWeight: 500, color: '#3d2b28' }}>Petal</span>
        </Link>

        <nav style={{ display: 'flex', gap: '8px' }}>
          {[['/', 'Home'], ['/products', 'Shop'], ['/about', 'About']].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '8px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: 600, color: '#8b6b67', textDecoration: 'none', transition: 'all 0.2s' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#fce8e4'; e.currentTarget.style.color = '#e87e6f'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8b6b67'; }}>
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {user ? (
            <>
              <Link to="/orders" style={{ padding: '8px 16px', borderRadius: '50px', fontSize: '14px', fontWeight: 600, color: '#8b6b67', textDecoration: 'none' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#fce8e4'; e.currentTarget.style.color = '#e87e6f'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#8b6b67'; }}>
                My Orders
              </Link>
              <button onClick={() => { signout(); navigate('/'); }} style={{ background: 'none', border: 'none', fontSize: '14px', fontWeight: 600, color: '#c4a09c', cursor: 'pointer', fontFamily: 'Nunito, sans-serif', padding: '8px 16px', borderRadius: '50px' }}
                onMouseEnter={e => e.currentTarget.style.color = '#e87e6f'}
                onMouseLeave={e => e.currentTarget.style.color = '#c4a09c'}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin"><button className="btn-secondary" style={{ padding: '8px 20px', fontSize: '13px' }}>Sign In</button></Link>
              <Link to="/signup"><button className="btn-primary" style={{ padding: '8px 20px', fontSize: '13px' }}>Join Petal</button></Link>
            </>
          )}
          <Link to="/cart" style={{ position: 'relative', textDecoration: 'none', background: '#fce8e4', border: '1.5px solid #f0c4bc', borderRadius: '50px', padding: '8px 14px', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#e87e6f" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cartCount > 0 && <span style={{ background: '#e87e6f', color: 'white', minWidth: '18px', height: '18px', borderRadius: '50px', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px' }}>{cartCount}</span>}
          </Link>
        </div>
      </div>
    </header>
  );
}
