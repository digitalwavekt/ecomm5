import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useCart } from '../CartContext.jsx';

export default function Navbar() {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) navigate('/products?search=' + encodeURIComponent(search.trim()));
  };

  return (
    <header style={{ background: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 100, boxShadow: '0 1px 4px rgba(0,0,0,0.06)' }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', gap: '20px', height: '68px' }}>
        <Link to="/" style={{ textDecoration: 'none', flexShrink: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', background: '#2563eb', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 700, fontSize: '16px', fontFamily: 'DM Sans, sans-serif' }}>B</span>
          </div>
          <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '20px', fontWeight: 500, color: '#0f172a' }}>BrightMart</span>
        </Link>

        <form onSubmit={handleSearch} style={{ flex: 1, maxWidth: '460px' }}>
          <div style={{ position: 'relative' }}>
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products..."
              style={{ width: '100%', padding: '10px 14px 10px 38px', border: '1.5px solid #e2e8f0', borderRadius: '8px', fontSize: '14px', outline: 'none', fontFamily: 'DM Sans, sans-serif', background: '#f8f9fc' }}
              onFocus={e => { e.target.style.borderColor = '#2563eb'; e.target.style.background = 'white'; }}
              onBlur={e => { e.target.style.borderColor = '#e2e8f0'; e.target.style.background = '#f8f9fc'; }} />
            <span style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8', fontSize: '16px' }}>⌕</span>
          </div>
        </form>

        <nav style={{ display: 'flex', gap: '4px' }}>
          {[['/', 'Home'], ['/products', 'Products'], ['/about', 'About']].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '8px 12px', borderRadius: '6px', fontSize: '14px', fontWeight: 500, color: '#475569', textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.color = '#2563eb'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto' }}>
          {user ? (
            <>
              <Link to="/orders" style={{ padding: '8px 12px', fontSize: '14px', fontWeight: 500, color: '#475569', textDecoration: 'none', borderRadius: '6px' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.color = '#2563eb'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
                Orders
              </Link>
              <button onClick={() => { signout(); navigate('/'); }} style={{ padding: '8px 12px', fontSize: '14px', color: '#475569', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '6px', fontFamily: 'DM Sans, sans-serif' }}
                onMouseEnter={e => { e.currentTarget.style.background = '#fee2e2'; e.currentTarget.style.color = '#dc2626'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#475569'; }}>
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/signin"><button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }}>Sign In</button></Link>
              <Link to="/signup"><button className="btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>Sign Up</button></Link>
            </>
          )}
          <Link to="/cart" style={{ position: 'relative', textDecoration: 'none', padding: '8px', borderRadius: '8px', background: '#f8f9fc', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#475569" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: '-6px', right: '-6px', background: '#2563eb', color: 'white', width: '18px', height: '18px', borderRadius: '50%', fontSize: '10px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
