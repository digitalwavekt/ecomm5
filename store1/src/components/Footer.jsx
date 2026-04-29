// Footer.jsx
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={{ background: '#080808', borderTop: '1px solid #1a1a1a', padding: '60px 0 30px' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '40px', marginBottom: '48px' }}>
          <div>
            <div style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '22px', fontWeight: 300, color: '#f0ebe0', letterSpacing: '0.1em', marginBottom: '8px' }}>LUXE NOIR</div>
            <div style={{ fontSize: '8px', letterSpacing: '0.3em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '16px' }}>Premium Collection</div>
            <p style={{ fontSize: '12px', color: '#5a5550', lineHeight: 1.8 }}>Curated luxury for those who appreciate the finer details in every purchase.</p>
          </div>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#9a9080', textTransform: 'uppercase', marginBottom: '16px' }}>Shop</div>
            {[{ to: '/products', label: 'All Products' }, { to: '/products?featured=true', label: 'Featured' }, { to: '/products?category=electronics', label: 'Electronics' }, { to: '/products?category=fashion', label: 'Fashion' }].map(l => (
              <div key={l.to} style={{ marginBottom: '8px' }}><Link to={l.to} style={{ fontSize: '12px', color: '#5a5550', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#c9a84c'} onMouseLeave={e => e.target.style.color = '#5a5550'}>{l.label}</Link></div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#9a9080', textTransform: 'uppercase', marginBottom: '16px' }}>Policies</div>
            {[{ to: '/privacy', label: 'Privacy Policy' }, { to: '/refund', label: 'Refund Policy' }, { to: '/shipping', label: 'Shipping Policy' }, { to: '/about', label: 'About Us' }].map(l => (
              <div key={l.to} style={{ marginBottom: '8px' }}><Link to={l.to} style={{ fontSize: '12px', color: '#5a5550', textDecoration: 'none' }} onMouseEnter={e => e.target.style.color = '#c9a84c'} onMouseLeave={e => e.target.style.color = '#5a5550'}>{l.label}</Link></div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: '10px', letterSpacing: '0.2em', color: '#9a9080', textTransform: 'uppercase', marginBottom: '16px' }}>Contact</div>
            <div style={{ fontSize: '12px', color: '#5a5550', lineHeight: 2 }}>
              <div>support@luxenoir.in</div>
              <div>+91 98765 43210</div>
              <div>Mon–Sat, 10am–7pm</div>
            </div>
          </div>
        </div>
        <div style={{ borderTop: '1px solid #1a1a1a', paddingTop: '24px', display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <span style={{ fontSize: '11px', color: '#3a3530' }}>© 2025 Luxe Noir. All rights reserved.</span>
          <span style={{ fontSize: '11px', color: '#3a3530' }}>Crafted with precision</span>
        </div>
      </div>
    </footer>
  );
}
