import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background: '#0f172a', color: '#94a3b8', padding: '48px 0 24px', marginTop: '60px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
              <div style={{ width: '28px', height: '28px', background: '#2563eb', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: 'white', fontWeight: 700, fontSize: '14px' }}>B</span>
              </div>
              <span style={{ fontFamily: 'Playfair Display, serif', fontSize: '18px', color: 'white' }}>BrightMart</span>
            </div>
            <p style={{ fontSize: '13px', lineHeight: 1.7 }}>Your smart everyday shopping destination for quality products at great prices.</p>
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'white', fontSize: '14px', marginBottom: '14px' }}>Shop</div>
            {[['/products', 'All Products'], ['/products?category=electronics', 'Electronics'], ['/products?category=fashion', 'Fashion'], ['/products?category=home-kitchen', 'Home & Kitchen']].map(([to, label]) => (
              <div key={to} style={{ marginBottom: '8px' }}><Link to={to} style={{ fontSize: '13px', color: '#94a3b8', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#dbeafe'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>{label}</Link></div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'white', fontSize: '14px', marginBottom: '14px' }}>Help</div>
            {[['/privacy', 'Privacy Policy'], ['/refund', 'Refund Policy'], ['/shipping', 'Shipping Info'], ['/about', 'About Us']].map(([to, label]) => (
              <div key={to} style={{ marginBottom: '8px' }}><Link to={to} style={{ fontSize: '13px', color: '#94a3b8', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#dbeafe'} onMouseLeave={e => e.target.style.color = '#94a3b8'}>{label}</Link></div>
            ))}
          </div>
          <div>
            <div style={{ fontWeight: 600, color: 'white', fontSize: '14px', marginBottom: '14px' }}>Contact</div>
            <div style={{ fontSize: '13px', lineHeight: 2 }}><div>hello@brightmart.in</div><div>+91 80123 45678</div><div>Mon–Sat 9am–8pm</div></div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1e293b', paddingTop: '20px', fontSize: '12px', textAlign: 'center', color: '#475569' }}>© 2025 BrightMart. All rights reserved.</div>
      </div>
    </footer>
  );
}
