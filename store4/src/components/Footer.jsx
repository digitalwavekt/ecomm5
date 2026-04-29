import { Link } from 'react-router-dom';
export default function Footer() {
  return (
    <footer style={{ background: 'white', borderTop: '1px solid #f0ddd9', padding: '48px 0 24px', marginTop: '60px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '32px', marginBottom: '40px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
              <span style={{ fontSize: '20px' }}>🌸</span>
              <span style={{ fontFamily: 'Lora, serif', fontSize: '20px', color: '#3d2b28' }}>Petal</span>
            </div>
            <p style={{ fontSize: '13px', color: '#8b6b67', lineHeight: 1.7 }}>Curating beautiful things for a beautiful life. Shop with joy, shop with Petal.</p>
          </div>
          {[{ title: 'Shop', links: [['/products', 'All Products'], ['/products?category=fashion', 'Fashion'], ['/products?category=home-kitchen', 'Home']] }, { title: 'Support', links: [['/privacy', 'Privacy'], ['/refund', 'Returns'], ['/shipping', 'Shipping'], ['/about', 'About Us']] }].map(col => (
            <div key={col.title}>
              <div style={{ fontFamily: 'Lora, serif', fontWeight: 500, color: '#3d2b28', marginBottom: '14px' }}>{col.title}</div>
              {col.links.map(([to, label]) => (
                <div key={to} style={{ marginBottom: '8px' }}><Link to={to} style={{ fontSize: '13px', color: '#8b6b67', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#e87e6f'} onMouseLeave={e => e.target.style.color = '#8b6b67'}>{label}</Link></div>
              ))}
            </div>
          ))}
          <div>
            <div style={{ fontFamily: 'Lora, serif', fontWeight: 500, color: '#3d2b28', marginBottom: '14px' }}>Say Hello</div>
            <div style={{ fontSize: '13px', color: '#8b6b67', lineHeight: 2 }}><div>hello@petalstore.in</div><div>+91 98001 23456</div><div>Mon–Sat 10am–7pm</div></div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #f0ddd9', paddingTop: '20px', fontSize: '12px', textAlign: 'center', color: '#c4a09c' }}>© 2025 Petal. Made with love 🌸</div>
      </div>
    </footer>
  );
}
