function PolicyPage({ title, emoji, subtitle, sections }) {
  return (
    <div style={{ background: '#fef9f6', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '760px' }}>
        <div style={{ background: 'white', borderRadius: '24px', border: '1.5px solid #f0ddd9', overflow: 'hidden', boxShadow: '0 4px 24px rgba(232,126,111,0.08)' }}>
          <div style={{ background: 'linear-gradient(135deg, #fce8e4, #f8f0ff)', padding: '48px 48px 32px' }}>
            <div style={{ fontSize: '40px', marginBottom: '12px' }}>{emoji}</div>
            <h1 style={{ fontFamily: 'Lora, serif', fontSize: '40px', color: '#3d2b28', marginBottom: '8px' }}>{title}</h1>
            <p style={{ color: '#8b6b67', fontSize: '14px' }}>{subtitle}</p>
          </div>
          <div style={{ padding: '40px 48px' }}>
            {sections.map((s, i) => (
              <div key={s.title} style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: i < sections.length - 1 ? '1px solid #f0ddd9' : 'none' }}>
                <h2 style={{ fontFamily: 'Lora, serif', fontSize: '20px', color: '#e87e6f', marginBottom: '10px' }}>{s.title}</h2>
                <p style={{ fontSize: '14px', color: '#8b6b67', lineHeight: 1.9 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return <PolicyPage title="About Petal" emoji="🌸" subtitle="Our story & what we believe in" sections={[
    { title: 'Who We Are', body: 'Petal was born from a love of beautiful, thoughtful things. Founded in 2022 by two friends who believed online shopping should feel joyful — not overwhelming — we set out to build a store where every product is worth your time and money.' },
    { title: 'Our Curation Promise', body: 'Everything on Petal is handpicked. We look for products that combine quality, aesthetics, and value. If it does not spark joy, it does not make our collection.' },
    { title: 'Our Values', body: 'We care about sustainability, quality over quantity, and building a community of conscious shoppers. We\'re always improving our packaging, reducing waste, and choosing partners who share our values.' },
    { title: 'Say Hello', body: 'We love hearing from you! Email: hello@petalstore.in · Call: +91 98001 23456 · Mon–Sat, 10am–7pm IST.' },
  ]} />;
}

export function Privacy() {
  return <PolicyPage title="Privacy Policy" emoji="🔒" subtitle="Last updated: January 2025" sections={[
    { title: 'Information We Collect', body: 'We collect your name, mobile number, email address, and delivery address when you create an account or place an order. We also use anonymised analytics to understand how our website is used.' },
    { title: 'How We Use It', body: 'Your information is used to process and deliver orders, send shipping updates, and occasionally let you know about special offers (you can opt out anytime). We do not sell your data — ever.' },
    { title: 'Keeping Your Data Safe', body: 'All data is encrypted using TLS in transit and bcrypt-hashed for passwords at rest. We follow strict security protocols and conduct regular audits.' },
    { title: 'Cookies', body: 'We use essential session cookies and optional analytics cookies. You can manage cookie preferences from your browser settings.' },
    { title: 'Your Rights', body: 'Email privacy@petalstore.in to access, update, or delete your personal data. We respond within 14 business days.' },
  ]} />;
}

export function Refund() {
  return <PolicyPage title="Returns & Refunds" emoji="💝" subtitle="We make it easy to return — promise" sections={[
    { title: 'Our Return Window', body: 'We offer a 7-day return window from the date of delivery. Items must be unused, in original packaging with all tags attached. We inspect every return to ensure fairness for all our customers.' },
    { title: 'Starting a Return', body: 'Go to My Orders in your account, select the item, and tap "Return". Choose your reason and attach a photo if needed. We arrange free reverse pickup within 24 hours of approval.' },
    { title: 'Getting Your Money Back', body: 'Refunds are processed within 5-7 business days of receiving the returned item. Online payments refund to the original method; COD orders get bank transfer refunds within 7 days.' },
    { title: 'Damaged or Wrong Item?', body: 'If something arrived damaged or wasn\'t what you ordered, let us know within 48 hours with a photo. We\'ll send a replacement or full refund — no questions asked, no waiting.' },
    { title: 'Items We Can\'t Take Back', body: 'Personalised items, opened hygiene products, perishables, and items marked as final sale are not eligible for return.' },
  ]} />;
}

export function Shipping() {
  return <PolicyPage title="Shipping Info" emoji="🚚" subtitle="Fast, reliable delivery to your door" sections={[
    { title: 'Shipping Charges', body: 'Free standard shipping on all orders above ₹500! For orders below ₹500, a small ₹49 fee applies. Express next-day delivery is available in select cities for ₹99.' },
    { title: 'Delivery Timeline', body: 'Metro cities: 2-4 business days. Other cities: 4-6 business days. Remote locations: 6-9 business days. Express delivery (where available): next business day.' },
    { title: 'Order Processing', body: 'Orders placed before 2:00 PM on working days are dispatched same day with love. Weekend orders are shipped on the next Monday morning.' },
    { title: 'Track Your Order', body: 'Once shipped, you\'ll receive an SMS with your tracking link. You can also check real-time status under My Orders in your account.' },
    { title: 'Delivery Attempts', body: 'Our courier will attempt delivery three times. If all attempts fail, your order returns to us and you\'ll receive a full refund or we\'ll reschedule delivery — whichever you prefer.' },
  ]} />;
}

export default About;
