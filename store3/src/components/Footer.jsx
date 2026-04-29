import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background: '#000', borderTop: '3px solid #e8ff00', padding: '48px 0 24px', marginTop: '60px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '40px', color: '#e8ff00', marginBottom: '8px' }}>VOLT</div>
            <p style={{ fontSize: '13px', color: '#555', lineHeight: 1.7 }}>Bold deals. No nonsense. The fastest way to shop everything you need.</p>
          </div>
          {[
            { title: 'SHOP', links: [['/products', 'All Products'], ['/products?category=electronics', 'Electronics'], ['/products?category=fashion', 'Fashion']] },
            { title: 'INFO', links: [['/privacy', 'Privacy'], ['/refund', 'Refunds'], ['/shipping', 'Shipping'], ['/about', 'About']] },
          ].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#e8ff00', letterSpacing: '0.15em', marginBottom: '16px' }}>{col.title}</div>
              {col.links.map(([to, label]) => (
                <div key={to} style={{ marginBottom: '8px' }}><Link to={to} style={{ fontSize: '13px', color: '#555', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#e8ff00'} onMouseLeave={e => e.target.style.color = '#555'}>{label}</Link></div>
              ))}
            </div>
          ))}
          <div>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#e8ff00', letterSpacing: '0.15em', marginBottom: '16px' }}>CONTACT</div>
            <div style={{ fontSize: '12px', color: '#555', fontFamily: 'Space Mono, monospace', lineHeight: 2.2 }}>
              <div>hi@voltstore.in</div><div>+91 77889 00112</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '20px', fontSize: '11px', color: '#333', fontFamily: 'Space Mono, monospace', textAlign: 'center' }}>© 2025 VOLT. HIGH VOLTAGE DEALS.</div>
      </div>
    </footer>
  );
}
