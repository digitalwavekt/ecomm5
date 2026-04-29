function PolicyPage({ title, tag, sections }) {
  return (
    <div style={{ background: '#0d0d0d', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '11px', color: '#e8ff00', marginBottom: '8px' }}>{tag}</div>
        <div style={{ fontFamily: 'Bebas Neue, sans-serif', fontSize: '64px', color: '#f5f5f5', lineHeight: 1, marginBottom: '4px' }}>{title}</div>
        <div style={{ width: '80px', height: '4px', background: '#e8ff00', marginBottom: '48px' }} />
        {sections.map((s, i) => (
          <div key={s.title} style={{ marginBottom: '36px', paddingBottom: '36px', borderBottom: i < sections.length - 1 ? '1px solid #1a1a1a' : 'none' }}>
            <div style={{ fontFamily: 'Space Mono, monospace', fontSize: '12px', color: '#e8ff00', marginBottom: '10px' }}>// {s.title.toUpperCase()}</div>
            <p style={{ fontSize: '14px', color: '#888', lineHeight: 1.9, fontFamily: 'Inter, sans-serif' }}>{s.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return <PolicyPage title="ABOUT VOLT" tag="// WHO WE ARE" sections={[
    { title: 'Our Identity', body: 'VOLT launched in 2022 with one mission: make shopping fast, bold, and honest. We cut through the noise and bring you the products that actually matter — at prices that respect your money. No fake reviews. No inflated "original" prices. Just real deals.' },
    { title: 'The VOLT Philosophy', body: 'We believe great products should be easy to find and easier to afford. Our team hunts down the best items across electronics, fashion, home, sports, and books — and lists only what we\'d personally buy.' },
    { title: 'Operations', body: 'VOLT operates warehouses in Delhi, Mumbai, and Hyderabad, enabling fast 2-day delivery to most metros. All items are quality-checked before dispatch.' },
    { title: 'Contact', body: 'hi@voltstore.in · +91 77889 00112 · Mon–Sat 9am–9pm IST. For bulk/B2B orders: b2b@voltstore.in.' },
  ]} />;
}

export function Privacy() {
  return <PolicyPage title="PRIVACY" tag="// YOUR DATA" sections={[
    { title: 'What We Collect', body: 'VOLT collects your name, mobile number, email, and delivery address. We also track browsing and purchase history to improve recommendations. All data is encrypted and stored in India.' },
    { title: 'How We Use It', body: 'Your data powers order processing, delivery tracking, and personalised recommendations. We do not sell your data to advertisers, ever.' },
    { title: 'Third Parties', body: 'We share minimal data with delivery partners (name, address, mobile) to fulfil orders. Payment gateways handle transactions independently and securely.' },
    { title: 'Your Control', body: 'Email privacy@voltstore.in to access, correct, or delete your data. All requests processed within 15 days.' },
    { title: 'Security', body: 'All data in transit is TLS 1.3 encrypted. Passwords are bcrypt-hashed. We run monthly security audits.' },
  ]} />;
}

export function Refund() {
  return <PolicyPage title="REFUNDS" tag="// NO DRAMA RETURNS" sections={[
    { title: 'Return Window', body: '7 days from delivery for most products. Items must be unused, in original packaging with all accessories and tags intact. Electronics: sealed box returns only.' },
    { title: 'How to Return', body: 'Go to Orders → select item → tap Return. Pick your reason. Upload a photo. We will arrange free pickup within 24 hours.' },
    { title: 'Refund Speed', body: 'Refunds are processed within 5-7 business days after we inspect the returned item. COD refunds go via bank transfer within 7 days.' },
    { title: 'Damaged Goods', body: 'Got something busted? Email with photos within 24 hours of delivery. We replace or refund, no questions asked, no waiting.' },
    { title: 'No-Return Items', body: 'Perishables, personalised items, opened consumables, and items marked FINAL SALE are not returnable.' },
  ]} />;
}

export function Shipping() {
  return <PolicyPage title="SHIPPING" tag="// FAST DELIVERY" sections={[
    { title: 'Charges', body: 'FREE shipping on all orders above ₹500. ₹49 flat fee below ₹500. Express next-day delivery available in top 8 metros at ₹99.' },
    { title: 'Speed', body: 'Metros: 1-3 days. Other cities: 3-5 days. Rural/remote: 5-8 days. Express: next business day in select locations.' },
    { title: 'Cutoff', body: 'Orders before 2:00 PM on weekdays ship same day. Weekend and holiday orders ship next business morning.' },
    { title: 'Tracking', body: 'SMS + email tracking link sent on dispatch. Real-time updates via our courier partner apps.' },
    { title: 'Failed Delivery', body: 'Three delivery attempts made. After that, package returns to warehouse. Re-delivery arranged free of charge if requested within 5 days.' },
  ]} />;
}

export default About;
