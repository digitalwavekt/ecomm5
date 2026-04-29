import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useCart } from '../CartContext.jsx';

export default function Navbar() {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header style={{
      background: 'rgba(10,10,10,0.95)',
      backdropFilter: 'blur(8px)',
      borderBottom: '1px solid #2a2520',
      position: 'sticky', top: 0, zIndex: 100,
    }}>
      {/* Top bar */}
      <div style={{ borderBottom: '1px solid #1a1a1a', padding: '6px 0', textAlign: 'center' }}>
        <span style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#c9a84c', textTransform: 'uppercase' }}>
          Free shipping on orders above ₹500 · Luxury guaranteed
        </span>
      </div>

      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '72px' }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '26px', fontWeight: 300, color: '#f0ebe0', letterSpacing: '0.1em' }}>
              LUXE NOIR
            </div>
            <div style={{ fontSize: '8px', letterSpacing: '0.35em', color: '#c9a84c', textTransform: 'uppercase', marginTop: '-4px' }}>
              Premium Collection
            </div>
          </div>
        </Link>

        {/* Nav links */}
        <nav style={{ display: 'flex', gap: '32px', alignItems: 'center' }}>
          {['/', '/products', '/about'].map((path, i) => {
            const labels = ['Home', 'Collection', 'About'];
            return (
              <Link key={path} to={path} style={{
                fontSize: '11px', letterSpacing: '0.15em', textTransform: 'uppercase',
                color: '#9a9080', transition: 'color 0.2s', textDecoration: 'none',
              }}
              onMouseEnter={e => e.target.style.color = '#c9a84c'}
              onMouseLeave={e => e.target.style.color = '#9a9080'}>
                {labels[i]}
              </Link>
            );
          })}
        </nav>

        {/* Right icons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {user ? (
            <>
              <Link to="/orders" style={{ fontSize: '11px', letterSpacing: '0.1em', color: '#9a9080', textDecoration: 'none' }}
                onMouseEnter={e => e.target.style.color = '#c9a84c'}
                onMouseLeave={e => e.target.style.color = '#9a9080'}>
                Orders
              </Link>
              <button onClick={() => { signout(); navigate('/'); }} style={{
                background: 'none', border: 'none', fontSize: '11px', letterSpacing: '0.1em',
                color: '#9a9080', cursor: 'pointer', textTransform: 'uppercase',
              }}
              onMouseEnter={e => e.target.style.color = '#cf6679'}
              onMouseLeave={e => e.target.style.color = '#9a9080'}>
                Sign Out
              </button>
            </>
          ) : (
            <Link to="/signin" style={{ fontSize: '11px', letterSpacing: '0.1em', color: '#9a9080', textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.color = '#c9a84c'}
              onMouseLeave={e => e.target.style.color = '#9a9080'}>
              Account
            </Link>
          )}

          <Link to="/cart" style={{ position: 'relative', textDecoration: 'none' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#c9a84c" strokeWidth="1.5">
              <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 01-8 0"/>
            </svg>
            {cartCount > 0 && (
              <span style={{
                position: 'absolute', top: '-6px', right: '-6px',
                background: '#c9a84c', color: '#0a0a0a',
                width: '16px', height: '16px', borderRadius: '50%',
                fontSize: '9px', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
