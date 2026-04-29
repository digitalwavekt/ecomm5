function PolicyPage({ title, subtitle, sections, accent = '#2563eb' }) {
  return (
    <div style={{ background: '#f8f9fc', minHeight: '100vh', padding: '60px 0' }}>
      <div className="container" style={{ maxWidth: '780px' }}>
        <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #e2e8f0', overflow: 'hidden' }}>
          <div style={{ background: 'linear-gradient(135deg, #eff6ff, #dbeafe)', padding: '48px 48px 32px' }}>
            <h1 style={{ fontFamily: 'Playfair Display, serif', fontSize: '40px', color: '#0f172a', marginBottom: '8px' }}>{title}</h1>
            <p style={{ color: '#475569', fontSize: '14px' }}>{subtitle}</p>
          </div>
          <div style={{ padding: '40px 48px' }}>
            {sections.map((s, i) => (
              <div key={s.title} style={{ marginBottom: '32px', paddingBottom: '32px', borderBottom: i < sections.length - 1 ? '1px solid #f1f5f9' : 'none' }}>
                <h2 style={{ fontSize: '18px', fontWeight: 600, color: '#0f172a', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ width: '6px', height: '6px', background: accent, borderRadius: '50%', display: 'inline-block' }} />{s.title}
                </h2>
                <p style={{ fontSize: '14px', color: '#475569', lineHeight: 1.8 }}>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function About() {
  return <PolicyPage title="About BrightMart" subtitle="Your trusted smart shopping companion" sections={[
    { title: 'Who We Are', body: 'BrightMart is India\'s smart shopping platform, founded in 2021 to make quality products accessible to every household. We believe great products should not require luxury budgets, and have built a platform that makes daily shopping smarter, faster, and more affordable.' },
    { title: 'Our Mission', body: 'We connect millions of shoppers with thousands of quality products — from electronics and fashion to home essentials and books. Every product is quality-checked, every price is competitive, and every delivery is tracked.' },
    { title: 'Why Choose Us', body: 'BrightMart offers the widest selection at honest prices. Our platform is built on transparency: no hidden fees, no fake discounts, no surprise charges. What you see is what you get.' },
    { title: 'Contact Us', body: 'Email: hello@brightmart.in · Phone: +91 80123 45678 · Support hours: Monday–Saturday, 9:00 AM – 8:00 PM IST.' },
  ]} />;
}

export function Privacy() {
  return <PolicyPage title="Privacy Policy" subtitle="Effective: January 2025" sections={[
    { title: 'Data We Collect', body: 'BrightMart collects your name, mobile number, email, and delivery address when you create an account or check out. We also collect anonymised browsing and purchase data to improve product recommendations.' },
    { title: 'How We Use It', body: 'Your data is used to process orders, send shipping updates, personalise your shopping experience, and occasionally send promotional messages you can opt out of at any time.' },
    { title: 'Data Sharing', body: 'We share order data only with delivery partners to fulfil your orders. We never sell or rent your personal information. Payment data is handled by PCI-DSS compliant payment processors and never stored on our servers.' },
    { title: 'Your Rights', body: 'You can request to view, correct, or delete your personal data by emailing privacy@brightmart.in. We respond within 15 business days.' },
    { title: 'Cookies & Tracking', body: 'We use essential cookies for login sessions and analytics cookies to improve site performance. You can opt out of analytics cookies through your browser settings.' },
    { title: 'Contact', body: 'Privacy queries: privacy@brightmart.in · BrightMart Digital Pvt Ltd, 18 Tech Park, Whitefield, Bengaluru 560066.' },
  ]} />;
}

export function Refund() {
  return <PolicyPage title="Refund & Return Policy" subtitle="Effective: January 2025" sections={[
    { title: 'Return Eligibility', body: 'You may return most items within 7 days of delivery, provided they are unused, in original packaging with all tags attached. Electronics must be in original sealed condition with all accessories.' },
    { title: 'How to Return', body: 'Log in to your BrightMart account, go to Orders, and select the item to return. Choose your reason, submit photos if applicable, and we will schedule a free pickup within 24 hours.' },
    { title: 'Refund Timeline', body: 'Refunds are issued within 5-7 business days after we receive and inspect the item. Online payments are refunded to the original method; COD orders receive bank transfer refunds within 7 days.' },
    { title: 'Damaged Items', body: 'If your order arrives damaged, report it within 24 hours with photos via the app or email. We will dispatch a replacement or issue a full refund immediately, no questions asked.' },
    { title: 'Non-Returnable Items', body: 'Perishables, personalised items, digital products, and items damaged through misuse are not eligible for return.' },
    { title: 'Exchanges', body: 'Exchange for a different size or colour of the same product is available subject to stock. Contact support@brightmart.in to check availability.' },
  ]} />;
}

export function Shipping() {
  return <PolicyPage title="Shipping Policy" subtitle="Effective: January 2025" sections={[
    { title: 'Shipping Charges', body: 'Free standard shipping on orders above ₹500. A flat ₹49 charge applies for orders below ₹500. Express 24-hour delivery is available in select cities at ₹99.' },
    { title: 'Delivery Times', body: 'Metro cities: 2-3 business days. Tier 2 cities: 3-5 business days. Rural areas and remote pin codes: 5-8 business days. Express delivery is available in Delhi, Mumbai, Bengaluru, Hyderabad, Chennai, Pune, and Kolkata.' },
    { title: 'Order Cutoff', body: 'Orders confirmed before 1:00 PM on weekdays are dispatched same day. Orders placed after 1:00 PM, on weekends, or on public holidays are dispatched the following business day.' },
    { title: 'Tracking', body: 'A tracking SMS and email are sent to your registered contact once your order ships. Track in real time from the Orders section of your account or via the courier\'s tracking portal.' },
    { title: 'Failed Deliveries', body: 'If delivery fails twice, the package is held at the nearest hub for 3 days. You will be notified via SMS. After 3 days, the order returns to our warehouse and a full refund is issued.' },
    { title: 'Shipping Partners', body: 'We use Delhivery, Bluedart, and Xpressbees depending on your location. The carrier is selected automatically to ensure the fastest delivery to your pin code.' },
  ]} />;
}

export default About;
