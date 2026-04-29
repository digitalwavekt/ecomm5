import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useCart } from '../CartContext.jsx';

export default function Navbar() {
  const { user, signout } = useAuth();
  const { cartCount } = useCart();
  const navigate = useNavigate();

  return (
    <header style={{ background: 'rgba(14,0,21,0.97)', borderBottom: '2px solid #bf5fff', position: 'sticky', top: 0, zIndex: 100, backdropFilter: 'blur(8px)' }}>
      {/* Marquee top bar */}
      <div style={{ background: 'linear-gradient(90deg, #bf5fff, #ff2dfc, #00f5ff, #bf5fff)', backgroundSize: '200%', animation: 'gradientScroll 3s linear infinite', padding: '5px 0', overflow: 'hidden' }}>
        <style>{`@keyframes gradientScroll { 0%{background-position:0%} 100%{background-position:200%} }`}</style>
        <div style={{ textAlign: 'center', fontFamily: 'Orbitron, sans-serif', fontSize: '10px', fontWeight: 700, color: '#0e0015', letterSpacing: '0.15em' }}>
          ◈ FREE SHIPPING ₹500+ ◈ 7-DAY RETURNS ◈ SECURE CHECKOUT ◈ NEW DROPS WEEKLY ◈
        </div>
      </div>

      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '22px', fontWeight: 900, background: 'linear-gradient(90deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', letterSpacing: '0.05em' }}>
            RETRO<span style={{ color: '#00f5ff', WebkitTextFillColor: '#00f5ff', textShadow: '0 0 10px rgba(0,245,255,0.8)' }}>ZONE</span>
          </div>
        </Link>

        <nav style={{ display: 'flex', gap: '4px' }}>
          {[['/', 'HOME'], ['/products', 'SHOP'], ['/about', 'ABOUT']].map(([to, label]) => (
            <Link key={to} to={to} style={{ padding: '8px 14px', fontSize: '12px', fontWeight: 700, fontFamily: 'Orbitron, sans-serif', color: '#a080c0', textDecoration: 'none', letterSpacing: '0.08em', transition: 'all 0.2s', borderBottom: '2px solid transparent' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#00f5ff'; e.currentTarget.style.textShadow = '0 0 10px rgba(0,245,255,0.7)'; e.currentTarget.style.borderBottomColor = '#00f5ff'; }}
              onMouseLeave={e => { e.currentTarget.style.color = '#a080c0'; e.currentTarget.style.textShadow = 'none'; e.currentTarget.style.borderBottomColor = 'transparent'; }}>
              {label}
            </Link>
          ))}
        </nav>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {user ? (
            <>
              <Link to="/orders" style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', color: '#a080c0', textDecoration: 'none', fontWeight: 700, letterSpacing: '0.05em' }}
                onMouseEnter={e => { e.target.style.color = '#00f5ff'; e.target.style.textShadow = '0 0 8px rgba(0,245,255,0.7)'; }}
                onMouseLeave={e => { e.target.style.color = '#a080c0'; e.target.style.textShadow = 'none'; }}>
                ORDERS
              </Link>
              <button onClick={() => { signout(); navigate('/'); }} style={{ background: 'none', border: 'none', fontFamily: 'Orbitron, sans-serif', fontSize: '11px', color: '#604880', cursor: 'pointer', letterSpacing: '0.05em', fontWeight: 700 }}
                onMouseEnter={e => { e.target.style.color = '#ff2dfc'; e.target.style.textShadow = '0 0 8px rgba(255,45,252,0.7)'; }}
                onMouseLeave={e => { e.target.style.color = '#604880'; e.target.style.textShadow = 'none'; }}>
                LOGOUT
              </button>
            </>
          ) : (
            <>
              <Link to="/signin"><button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '11px' }}>ENTER</button></Link>
              <Link to="/signup"><button className="btn-primary" style={{ padding: '8px 16px', fontSize: '11px' }}>JOIN</button></Link>
            </>
          )}
          <Link to="/cart" style={{ position: 'relative', textDecoration: 'none', background: 'rgba(191,95,255,0.1)', border: '1.5px solid rgba(191,95,255,0.5)', padding: '9px 12px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }}
            onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 0 14px rgba(191,95,255,0.6)'; e.currentTarget.style.borderColor = '#bf5fff'; }}
            onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = 'rgba(191,95,255,0.5)'; }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#bf5fff" strokeWidth="2"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            {cartCount > 0 && (
              <span style={{ position: 'absolute', top: '-7px', right: '-7px', background: '#ff2dfc', color: '#0e0015', width: '18px', height: '18px', borderRadius: '50%', fontSize: '10px', fontWeight: 900, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 8px rgba(255,45,252,0.8)' }}>{cartCount}</span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
