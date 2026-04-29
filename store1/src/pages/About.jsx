// About.jsx
export function About() {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div style={{ marginBottom: '48px' }}>
          <div style={{ fontSize: '10px', letterSpacing: '0.3em', color: '#c9a84c', textTransform: 'uppercase', marginBottom: '12px' }}>Our Story</div>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '56px', fontWeight: 300, color: '#f0ebe0', lineHeight: 1.1 }}>About Luxe Noir</h1>
          <div className="divider" style={{ margin: '24px 0' }} />
        </div>
        {[
          { title: 'Who We Are', body: 'Luxe Noir was founded in 2020 by a group of luxury connoisseurs who believed that premium quality should be accessible to every thoughtful buyer in India. We are not a marketplace — we are a curated destination. Every product in our collection is personally vetted, chosen for excellence in craftsmanship, material, and longevity.' },
          { title: 'Our Philosophy', body: 'We believe luxury is not about price — it is about intention. It is the pause before a purchase, the appreciation of quality over quantity, and the knowledge that what you own has been made with care. Our collection reflects this ethos: fewer, better things.' },
          { title: 'Our Promise', body: 'Every item listed on Luxe Noir comes with our quality guarantee. If you are ever unsatisfied with a purchase, our team is available to make it right. We stand behind every piece in our collection unconditionally.' },
          { title: 'Reach Us', body: 'Email: support@luxenoir.in · Phone: +91 98765 43210 · Hours: Monday–Saturday, 10:00 AM – 7:00 PM IST. For corporate or bulk inquiries, write to corporate@luxenoir.in.' },
        ].map(section => (
          <div key={section.title} style={{ marginBottom: '40px' }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '28px', fontWeight: 400, color: '#c9a84c', marginBottom: '12px' }}>{section.title}</h2>
            <p style={{ fontSize: '14px', color: '#9a9080', lineHeight: 1.9 }}>{section.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

// Privacy.jsx
export function Privacy() {
  return (
    <PolicyPage title="Privacy Policy" subtitle="Last updated: January 2025" sections={[
      { title: 'Information We Collect', body: 'Luxe Noir collects personal information you provide directly, including your name, mobile number, email address, and delivery address when you create an account or place an order. We also collect usage data such as browsing patterns and device information to improve our service.' },
      { title: 'How We Use Your Information', body: 'Your information is used exclusively to process orders, communicate about your purchases, send offers you have opted into, and improve our platform. Luxe Noir does not sell, rent, or share your personal information with third parties for marketing purposes.' },
      { title: 'Data Security', body: 'All data is encrypted in transit using TLS 1.3 and at rest. Passwords are hashed using bcrypt with a high work factor. We conduct periodic security audits and follow industry best practices for data protection.' },
      { title: 'Cookies', body: 'We use session cookies for authentication and minimal analytics cookies to understand how visitors use our site. You may disable cookies in your browser, though some features may not function correctly as a result.' },
      { title: 'Your Rights', body: 'You may request access to, correction of, or deletion of your personal data at any time by emailing privacy@luxenoir.in. We will respond within 30 days. You may also opt out of marketing communications at any time via the unsubscribe link in any email.' },
      { title: 'Contact', body: 'For privacy-related enquiries, contact our Privacy Officer at privacy@luxenoir.in or write to: Luxe Noir Privacy Team, 42 Prestige Towers, MG Road, Bengaluru 560001.' },
    ]} />
  );
}

// Refund.jsx
export function Refund() {
  return (
    <PolicyPage title="Refund & Returns Policy" subtitle="Last updated: January 2025" sections={[
      { title: 'Return Window', body: 'Luxe Noir offers a 7-day return window from the date of delivery. Items must be unused, in original packaging, with all tags intact. We do not accept returns of intimate apparel, personalised items, or perishables.' },
      { title: 'Initiating a Return', body: 'To initiate a return, email returns@luxenoir.in with your order number, reason for return, and photographs of the item. Our team will respond within 48 hours with a pickup confirmation. Reverse pickup is free for all eligible returns.' },
      { title: 'Refund Process', body: 'Once the returned item is received and inspected at our warehouse (typically 2–3 business days), we issue a refund to your original payment method within 5–7 business days. For Cash on Delivery orders, refunds are processed via bank transfer.' },
      { title: 'Damaged or Defective Items', body: 'If you receive a damaged or defective item, notify us within 48 hours of delivery with photographic evidence. We will arrange immediate replacement or a full refund at no additional cost to you.' },
      { title: 'Exchange Policy', body: 'Exchanges are available for size or colour variants of the same product, subject to availability. Email us at returns@luxenoir.in to check availability before initiating an exchange.' },
      { title: 'Non-Returnable Items', body: 'The following items are non-returnable: digital products, consumables once opened, items marked final sale, and products damaged by misuse. If in doubt, contact us before purchasing.' },
    ]} />
  );
}

// Shipping.jsx
export function Shipping() {
  return (
    <PolicyPage title="Shipping Policy" subtitle="Last updated: January 2025" sections={[
      { title: 'Shipping Charges', body: 'Luxe Noir offers free standard shipping on all orders above ₹500. Orders below ₹500 incur a flat ₹49 shipping charge. Express shipping is available at ₹99 for most pin codes.' },
      { title: 'Delivery Timelines', body: 'Standard delivery: 4–7 business days. Express delivery: 1–2 business days. Metro cities (Delhi, Mumbai, Bengaluru, Chennai, Hyderabad, Pune, Kolkata): 2–4 business days standard. Remote areas may take up to 10 business days.' },
      { title: 'Order Processing', body: 'Orders placed before 2:00 PM IST on business days are processed the same day. Orders placed after 2:00 PM, on weekends, or on public holidays are processed the next business day.' },
      { title: 'Tracking Your Order', body: 'Once your order is dispatched, you will receive an SMS on your registered mobile number with a tracking link. You may also view order status in the Orders section of your account.' },
      { title: 'Undelivered Orders', body: 'If delivery is attempted three times without success, the package is returned to our warehouse. You may contact us to arrange re-delivery at no additional charge within 7 days, after which the order may be cancelled.' },
      { title: 'International Shipping', body: 'Currently Luxe Noir ships only within India. We are working to expand internationally. To be notified when international shipping becomes available, register your interest at shipping@luxenoir.in.' },
    ]} />
  );
}

function PolicyPage({ title, subtitle, sections }) {
  return (
    <div style={{ background: '#0a0a0a', minHeight: '100vh', padding: '80px 0' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div style={{ marginBottom: '48px' }}>
          <h1 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '48px', fontWeight: 300, color: '#f0ebe0', marginBottom: '8px' }}>{title}</h1>
          <div style={{ fontSize: '11px', color: '#5a5550', letterSpacing: '0.05em' }}>{subtitle}</div>
          <div className="divider" style={{ margin: '20px 0' }} />
        </div>
        {sections.map(s => (
          <div key={s.title} style={{ marginBottom: '36px', paddingBottom: '36px', borderBottom: '1px solid #1a1a1a' }}>
            <h2 style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '24px', fontWeight: 400, color: '#c9a84c', marginBottom: '12px' }}>{s.title}</h2>
            <p style={{ fontSize: '14px', color: '#9a9080', lineHeight: 1.9 }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default About;
