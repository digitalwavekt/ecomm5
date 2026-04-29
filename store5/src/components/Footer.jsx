import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background: '#0a0010', borderTop: '2px solid #bf5fff', padding: '48px 0 24px', marginTop: '60px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '20px', fontWeight: 900, marginBottom: '14px' }}>
              <span style={{ background: 'linear-gradient(90deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>RETRO</span>
              <span style={{ color: '#00f5ff', textShadow: '0 0 8px rgba(0,245,255,0.7)' }}>ZONE</span>
            </div>
            <p style={{ fontSize: '13px', color: '#604880', lineHeight: 1.7, fontFamily: 'Rajdhani, sans-serif' }}>The ultimate destination for bold shoppers. Good vibes, great deals, retro energy.</p>
          </div>
          {[
            { title: 'SHOP', links: [['/products', 'All Products'], ['/products?category=electronics', 'Electronics'], ['/products?category=fashion', 'Fashion']] },
            { title: 'INFO', links: [['/privacy', 'Privacy'], ['/refund', 'Refunds'], ['/shipping', 'Shipping'], ['/about', 'About Us']] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', fontWeight: 700, color: '#bf5fff', letterSpacing: '0.1em', marginBottom: '16px', textShadow: '0 0 8px rgba(191,95,255,0.5)' }}>{col.title}</div>
              {col.links.map(([to, label]) => (
                <div key={to} style={{ marginBottom: '8px' }}>
                  <Link to={to} style={{ fontSize: '13px', color: '#604880', textDecoration: 'none', fontFamily: 'Rajdhani, sans-serif', fontWeight: 600 }}
                    onMouseEnter={e => { e.target.style.color = '#00f5ff'; e.target.style.textShadow = '0 0 6px rgba(0,245,255,0.5)'; }}
                    onMouseLeave={e => { e.target.style.color = '#604880'; e.target.style.textShadow = 'none'; }}>{label}
                  </Link>
                </div>
              ))}
            </div>
          ))}
          <div>
            <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '11px', fontWeight: 700, color: '#bf5fff', letterSpacing: '0.1em', marginBottom: '16px' }}>CONTACT</div>
            <div style={{ fontSize: '13px', color: '#604880', lineHeight: 2.2, fontFamily: 'Rajdhani, sans-serif', fontWeight: 500 }}>
              <div>hello@retrozone.in</div><div>+91 96321 07890</div><div>Mon–Sat 10am–9pm</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1a0030', paddingTop: '20px', textAlign: 'center', fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#2d0050', letterSpacing: '0.1em' }}>
          © 2025 RETROZONE ◈ STAY RETRO
        </div>
      </div>
    </footer>
  );
}
