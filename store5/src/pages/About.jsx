function PolicyPage({ title, tag, sections }) {
  return (
    <div style={{ background: '#0e0015', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '780px' }}>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '10px', color: '#00f5ff', letterSpacing: '0.2em', marginBottom: '8px', textShadow: '0 0 8px rgba(0,245,255,0.5)' }}>{tag}</div>
        <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '40px', fontWeight: 900, marginBottom: '6px' }}>
          <span style={{ background: 'linear-gradient(90deg, #bf5fff, #ff2dfc)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{title}</span>
        </div>
        <div style={{ width: '100px', height: '3px', background: 'linear-gradient(90deg, #bf5fff, #ff2dfc, #00f5ff)', marginBottom: '48px', boxShadow: '0 0 10px rgba(191,95,255,0.5)' }} />
        <div style={{ background: '#130020', border: '1.5px solid rgba(191,95,255,0.2)', padding: '40px', boxShadow: '0 0 30px rgba(191,95,255,0.08)' }}>
          {sections.map((s, i) => (
            <div key={s.title} style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: i < sections.length - 1 ? '1px solid #1a0030' : 'none' }}>
              <div style={{ fontFamily: 'Orbitron, sans-serif', fontSize: '12px', fontWeight: 700, color: '#bf5fff', letterSpacing: '0.1em', marginBottom: '12px', textShadow: '0 0 6px rgba(191,95,255,0.4)' }}>◈ {s.title.toUpperCase()}</div>
              <p style={{ fontFamily: 'Rajdhani, sans-serif', fontSize: '15px', fontWeight: 500, color: '#a080c0', lineHeight: 1.8 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return <PolicyPage title="ABOUT RETROZONE" tag="◈ WHO WE ARE ◈" sections={[
    { title: 'Our Origin Story', body: 'RetroZone was born in 2023 from the belief that shopping should feel like an event, not a chore. We fuse modern e-commerce convenience with bold retro-futuristic aesthetics — because buying something great should feel as good as using it.' },
    { title: 'What We Stand For', body: 'No corporate bloat. No inflated "original" prices. No fake reviews. RetroZone is built on transparency: real products, real prices, real people. We curate every item in our catalogue and stand behind every listing.' },
    { title: 'The Products', body: 'From cutting-edge electronics and standout fashion to home essentials, sports gear, and books — RetroZone carries products that earn their place. Our buyers test, review, and approve every SKU before it goes live.' },
    { title: 'Reach Us', body: 'hello@retrozone.in · +91 96321 07890 · Mon–Sat 10am–9pm IST. For partnerships and press: collab@retrozone.in.' },
  ]} />;
}

export function Privacy() {
  return <PolicyPage title="PRIVACY POLICY" tag="◈ YOUR DATA ◈" sections={[
    { title: 'Data We Collect', body: 'RetroZone collects your name, mobile number, email, and delivery address when you register or order. We store anonymised usage data to improve platform performance and personalise recommendations.' },
    { title: 'Usage', body: 'Your data is used solely to fulfil orders, send tracking updates, and — if you opt in — send promotional messages about deals and new drops. We never sell your data to third parties.' },
    { title: 'Security', body: 'All data in transit is encrypted using TLS 1.3. Passwords are stored as bcrypt hashes with a high cost factor. Our infrastructure undergoes quarterly security assessments.' },
    { title: 'Third Parties', body: 'Only delivery partners receive your name, mobile, and address to fulfil your order. Payment processors handle transactions under their own PCI-DSS compliant systems.' },
    { title: 'Your Rights', body: 'Email privacy@retrozone.in to request access, correction, or deletion of your personal data. We respond within 14 business days.' },
  ]} />;
}

export function Refund() {
  return <PolicyPage title="REFUND POLICY" tag="◈ NO-DRAMA RETURNS ◈" sections={[
    { title: 'Return Window', body: 'You have 7 days from delivery to initiate a return for most products. Items must be in unused condition, in original packaging with all tags and accessories intact. Electronics: factory-sealed returns only.' },
    { title: 'How to Return', body: 'Log in → My Orders → select the item → tap "Return". Choose your reason, upload photos if required. Free reverse pickup is arranged within 24 hours of approval.' },
    { title: 'Refund Timeline', body: 'After receiving and inspecting your return (1-2 business days), refunds are processed in 5-7 business days to your original payment method. COD orders receive bank transfer refunds within 7 days.' },
    { title: 'Damaged or Wrong Items', body: 'Received something broken or incorrect? Report within 48 hours with photos via Orders or at returns@retrozone.in. Immediate replacement or full refund — no friction, no delays.' },
    { title: 'Non-Returnable Items', body: 'Digital products, perishables, personalised items, opened hygiene products, and items explicitly marked "Final Sale" are not eligible for return.' },
  ]} />;
}

export function Shipping() {
  return <PolicyPage title="SHIPPING POLICY" tag="◈ FAST DELIVERY ◈" sections={[
    { title: 'Charges', body: 'Free standard shipping on all orders above ₹500. A flat ₹49 charge applies for orders below ₹500. Next-day express delivery is available in 8 major metros at ₹99.' },
    { title: 'Delivery Speed', body: 'Metro cities: 1-3 business days. Tier 2/3 cities: 3-6 business days. Remote pin codes: 5-9 business days. Express (where available): guaranteed next business day delivery.' },
    { title: 'Order Cut-off', body: 'Orders confirmed before 2:00 PM on weekdays are dispatched same-day. Weekend and public holiday orders are processed on the next working morning.' },
    { title: 'Tracking', body: 'An SMS with your tracking link is sent as soon as your order ships. Live tracking is also available under My Orders in your account. Expected delivery date shown on order confirmation.' },
    { title: 'Delivery Attempts', body: 'Our courier makes three delivery attempts. If all fail, the package is held at the nearest hub for 5 days. Contact us to reschedule free of charge, or a full refund is issued automatically.' },
  ]} />;
}

export default About;
