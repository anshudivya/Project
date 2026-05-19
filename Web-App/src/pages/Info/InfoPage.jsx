import { useState, useEffect } from 'react'
import { useReveal } from '../../hooks/useReveal'
import Footer from '../../components/Footer'

/* ─── Content registry ─────────────────────────────────────────── */
const CONTENT = {
  faq: {
    title: 'Frequently Asked Questions',
    subtitle: 'Everything you need to know',
    eyebrow: 'Support · FAQ',
    sections: [
      {
        heading: 'Orders & Delivery',
        items: [
          { q: 'How long does delivery take?', a: 'Standard delivery takes 5–7 business days across India. Expedited delivery (2–3 days) is available for select pin codes at checkout. We ship from Jaipur every weekday.' },
          { q: 'Do you ship internationally?', a: "Yes — we ship to the UAE, UK, USA, Canada, Australia, and Singapore. International orders are delivered within 10–14 business days. Duties and customs taxes are to the customer's account." },
          { q: 'Can I change or cancel my order?', a: 'Orders can be modified or cancelled within 2 hours of placement. After that, our fulfilment team begins preparing your parcel. Please contact us immediately via the Contact page.' },
          { q: 'What is your minimum order value?', a: 'There is no minimum order value. Free shipping is available on all orders above ₹2,000 within India.' },
        ],
      },
      {
        heading: 'Returns & Exchanges',
        items: [
          { q: 'What is your return policy?', a: 'We accept returns within 15 days of delivery. Items must be unworn, unwashed, and in original packaging with all tags intact. Sale items and accessories are final sale.' },
          { q: 'How do I initiate a return?', a: 'Visit our Returns page and enter your order number. We will arrange a complimentary pickup from your address within India. Refunds are processed within 7–10 business days of us receiving the item.' },
          { q: 'Can I exchange for a different size?', a: 'Yes — size exchanges are free and prioritised. Select "Exchange" when initiating your return and choose your preferred size. Subject to availability.' },
        ],
      },
      {
        heading: 'Product & Fabric',
        items: [
          { q: 'Are your fabrics truly sustainable?', a: 'All our fabrics are GOTS-certified organic or sourced from verified sustainable mills. We use only natural dyes (indigo, pomegranate, turmeric, madder root) and no azo dyes or chemical finishes.' },
          { q: 'How do I care for my PhoolAura piece?', a: 'Most pieces are dry clean or gentle cold-hand-wash. Care instructions are printed on each garment label and detailed on the product page. Do not tumble dry or wring silk pieces.' },
          { q: 'Why does the colour vary slightly from photos?', a: 'Natural dyes create gentle colour variance from batch to batch — this is a feature, not a flaw. We shoot in natural light, but screen calibration can also affect perception.' },
        ],
      },
      {
        heading: 'Account & Payments',
        items: [
          { q: 'What payment methods do you accept?', a: 'We accept all major credit and debit cards, UPI, net banking, and EMI options via Razorpay. International orders can be paid by Visa, Mastercard, or PayPal.' },
          { q: 'Is it safe to pay on PhoolAura?', a: 'All payments are processed over 256-bit TLS encryption via Razorpay, a PCI-DSS Level 1 compliant gateway. We never store your card details.' },
          { q: 'Do you offer gift wrapping?', a: 'Every PhoolAura order ships in our signature biodegradable kraft box with tissue, a floral card, and a hand-written note if requested.' },
        ],
      },
    ],
  },

  contact: {
    title: 'Get in Touch',
    subtitle: 'We love hearing from our community',
    eyebrow: 'Support · Contact',
    form: true,
    details: [
      { label: 'Customer Care', value: 'care@phoolaura.in', icon: '✉' },
      { label: 'WhatsApp', value: '+91 98765 43210', icon: '◎' },
      { label: 'Atelier (Jaipur)', value: '12, Bapu Bazar Lane, Jaipur 302001', icon: '⌂' },
      { label: 'Hours', value: 'Mon–Sat · 10am – 6pm IST', icon: '◷' },
    ],
  },

  'size-guide': {
    title: 'Size Guide',
    subtitle: 'Find your perfect fit',
    eyebrow: 'Information · Size Guide',
    sizeGuide: true,
  },

  sustainability: {
    title: 'Our Sustainability Pledge',
    subtitle: 'Fashion that gives back more than it takes',
    eyebrow: 'Information · Sustainability',
    pillars: [
      { emoji: '🌿', title: 'Natural Fibres Only', desc: 'We use certified organic cotton, pure silk, Chanderi, and mul mulmul — zero synthetics in our garments.' },
      { emoji: '🎨', title: 'Zero Chemical Dyes', desc: 'Our colour palette is drawn entirely from pomegranate rind, indigo leaves, madder root, and turmeric — nothing else.' },
      { emoji: '🤝', title: 'Fair Trade Commitment', desc: 'Every artisan earns at least 2× the regional living wage. We publish our wage data annually in our Impact Report.' },
      { emoji: '📦', title: 'Plastic-free Packaging', desc: 'All packaging — box, tissue, tape, and mailer — is made from recycled paper and compostable materials.' },
      { emoji: '🌊', title: 'Water Stewardship', desc: 'Our dyeing units run on closed-loop water systems, reducing freshwater consumption by 68% vs. conventional dye houses.' },
      { emoji: '♻', title: 'Take-back Programme', desc: 'Return any PhoolAura garment at end-of-life. We repair, upcycle, or responsibly recycle every piece.' },
    ],
  },

  'artisan-network': {
    title: 'Our Artisan Network',
    subtitle: '240+ families. One shared purpose.',
    eyebrow: 'Information · Artisan Network',
    artisans: [
      { name: 'Sanganer Block Printers', location: 'Sanganer, Rajasthan', craft: 'Block Printing', count: '48 families', ph: 'ph1' },
      { name: 'Maheshwar Weavers', location: 'Maheshwar, MP', craft: 'Chanderi & Maheshwari', count: '62 families', ph: 'ph6' },
      { name: 'Kantha Collective', location: 'Murshidabad, WB', craft: 'Kantha Embroidery', count: '74 families', ph: 'ph3' },
      { name: 'Bandhani Guild', location: 'Kutch, Gujarat', craft: 'Bandhani Tie-dye', count: '56 families', ph: 'ph8' },
    ],
  },

  'gift-cards': {
    title: 'Gift Cards',
    subtitle: 'The gift of considered beauty',
    eyebrow: 'Collections · Gift Cards',
    giftCard: true,
  },

  'track-order': {
    title: 'Track Your Order',
    subtitle: 'Know exactly where your aura is',
    eyebrow: 'Support · Track Order',
    trackForm: true,
  },

  returns: {
    title: 'Returns & Exchanges',
    subtitle: 'Hassle-free, always.',
    eyebrow: 'Support · Returns',
    returnSteps: [
      { step: '01', title: 'Initiate Online', desc: 'Enter your order number below or email care@phoolaura.in within 15 days of delivery.' },
      { step: '02', title: 'Free Pickup', desc: 'We arrange a complimentary doorstep pickup across 18,000 pin codes in India.' },
      { step: '03', title: 'Quality Check', desc: 'Our team inspects the returned piece. This takes 2–3 business days after receipt.' },
      { step: '04', title: 'Refund or Exchange', desc: 'Refund hits your original payment method in 7–10 days. Exchanges are dispatched within 3 days.' },
    ],
    returnPolicy: [
      '15-day return window from date of delivery',
      'Items must be unworn, unwashed, with original tags',
      'Sale items and accessories are final sale',
      'Customised or altered pieces are non-returnable',
      'Original shipping charges are non-refundable',
    ],
  },

  shipping: {
    title: 'Shipping Information',
    subtitle: 'How your order travels to you',
    eyebrow: 'Support · Shipping Info',
    shippingInfo: [
      { zone: 'India – Standard', time: '5–7 Business Days', cost: 'Free above ₹2,000 · ₹99 below' },
      { zone: 'India – Express', time: '2–3 Business Days', cost: '₹249 flat' },
      { zone: 'UAE & Middle East', time: '8–12 Business Days', cost: '₹799 flat' },
      { zone: 'UK & Europe', time: '10–14 Business Days', cost: '₹1,199 flat' },
      { zone: 'USA & Canada', time: '10–14 Business Days', cost: '₹999 flat' },
      { zone: 'Australia & NZ', time: '12–16 Business Days', cost: '₹1,099 flat' },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    subtitle: 'We respect your data as much as we respect our craft',
    eyebrow: 'Legal · Privacy',
    legal: [
      { heading: 'Data we collect', body: 'We collect your name, email, shipping address, and payment method (processed securely via Razorpay — we never store card numbers). We also collect anonymous usage analytics via Plausible (a privacy-first, cookie-free analytics tool).' },
      { heading: 'How we use your data', body: 'Your data is used solely to process and fulfil your orders, and to send you PhoolAura communications (which you can unsubscribe from at any time). We never sell, rent, or share your data with third parties for advertising.' },
      { heading: 'Cookies', body: 'We use strictly necessary session cookies for your cart, and no tracking cookies. We do not use third-party advertising pixels.' },
      { heading: 'Your rights', body: 'Under DPDP Act 2023 and GDPR, you have the right to access, correct, or delete your personal data at any time. Email privacy@phoolaura.in to exercise these rights.' },
      { heading: 'Data retention', body: 'Order records are retained for 7 years for accounting compliance. All other personal data is deleted within 90 days of your account closure.' },
      { heading: 'Contact', body: 'Data Controller: PhoolAura · 12, Bapu Bazar Lane, Jaipur 302001 · privacy@phoolaura.in' },
    ],
  },

  terms: {
    title: 'Terms of Service',
    subtitle: 'Our agreement with you, in plain language',
    eyebrow: 'Legal · Terms',
    legal: [
      { heading: 'Acceptance', body: 'By placing an order on PhoolAura you agree to these Terms. If you do not agree, please do not place an order.' },
      { heading: 'Products & Pricing', body: 'All prices are in Indian Rupees (INR) and inclusive of applicable GST. Prices may change without notice. We reserve the right to cancel orders placed at erroneous prices.' },
      { heading: 'Intellectual Property', body: 'All design motifs, photography, brand assets, and content on PhoolAura are our intellectual property. Reproduction without written consent is prohibited.' },
      { heading: 'Limitation of Liability', body: 'PhoolAura is not liable for indirect or consequential damages arising from use of our products or website beyond the value of your order.' },
      { heading: 'Governing Law', body: 'These Terms are governed by Indian law. Any disputes shall be submitted to the jurisdiction of the courts at Jaipur, Rajasthan.' },
      { heading: 'Updates', body: 'We may update these Terms at any time. Continued use of PhoolAura after changes constitutes acceptance of the revised Terms.' },
    ],
  },
}

/* ─── Sub-renderers ─────────────────────────────────────────────── */
function FAQ({ data }) {
  const [open, setOpen] = useState({})
  const toggle = (key) => setOpen(o => ({ ...o, [key]: !o[key] }))

  return (
    <div style={{ maxWidth: 780, margin: '0 auto' }}>
      {data.sections.map(sec => (
        <div key={sec.heading} style={{ marginBottom: '3rem' }}>
          <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.25rem', color: 'var(--bark)', marginBottom: '1.2rem', paddingBottom: '.8rem', borderBottom: '1px solid var(--border)' }}>
            {sec.heading}
          </h3>
          {sec.items.map((item, i) => {
            const key = sec.heading + i
            return (
              <div key={key} style={{ borderBottom: '1px solid var(--border)' }}>
                <button
                  onClick={() => toggle(key)}
                  style={{
                    width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    padding: '1.1rem 0', background: 'none', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--ff-sans)', fontSize: '.88rem', color: 'var(--bark)', textAlign: 'left',
                  }}
                >
                  {item.q}
                  <span style={{ color: 'var(--petal)', fontSize: '1.2rem', flexShrink: 0, marginLeft: '1rem', transform: open[key] ? 'rotate(45deg)' : 'none', transition: 'transform .3s' }}>+</span>
                </button>
                {open[key] && (
                  <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.85, paddingBottom: '1.2rem', fontWeight: 300 }}>{item.a}</p>
                )}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

function ContactForm({ toast }) {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) { toast('Please fill all required fields'); return }
    toast('Message sent! We\'ll get back to you within 24 hours ✓')
    setForm({ name: '', email: '', subject: '', message: '' })
  }

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', maxWidth: 1000, margin: '0 auto' }}>
      <div>
        <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.25rem', color: 'var(--bark)', marginBottom: '2rem' }}>Send us a message</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-fld"><label className="form-lbl">Full Name *</label>
              <input className="form-inp" value={form.name} onChange={set('name')} placeholder="Your name" />
            </div>
            <div className="form-fld"><label className="form-lbl">Email *</label>
              <input className="form-inp" type="email" value={form.email} onChange={set('email')} placeholder="your@email.com" />
            </div>
          </div>
          <div className="form-fld" style={{ marginBottom: '1rem' }}>
            <label className="form-lbl">Subject</label>
            <input className="form-inp" value={form.subject} onChange={set('subject')} placeholder="What's on your mind?" />
          </div>
          <div className="form-fld" style={{ marginBottom: '1.5rem' }}>
            <label className="form-lbl">Message *</label>
            <textarea className="form-inp" rows="5" value={form.message} onChange={set('message')} placeholder="Tell us everything..." style={{ resize: 'vertical' }} />
          </div>
          <button type="submit" className="btn-p">Send Message</button>
        </form>
      </div>
      <div>
        <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.25rem', color: 'var(--bark)', marginBottom: '2rem' }}>Other ways to reach us</h3>
        {CONTENT.contact.details.map(d => (
          <div key={d.label} style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', padding: '1.2rem', background: 'var(--cream2)', borderRadius: 'var(--r)' }}>
            <span style={{ fontSize: '1.4rem', flexShrink: 0, lineHeight: 1 }}>{d.icon}</span>
            <div>
              <div style={{ fontSize: '.66rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.3rem' }}>{d.label}</div>
              <div style={{ fontSize: '.88rem', color: 'var(--bark)' }}>{d.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function SizeGuide() {
  const tableStyle = { width: '100%', borderCollapse: 'collapse', fontSize: '.82rem', maxWidth: 700, margin: '0 auto 3rem' }
  const th = { padding: '.7rem 1rem', background: 'var(--bark2)', color: 'rgba(250,246,241,.85)', fontSize: '.66rem', letterSpacing: '.18em', textTransform: 'uppercase', textAlign: 'center' }
  const td = { padding: '.7rem 1rem', borderBottom: '1px solid var(--border)', textAlign: 'center', color: 'var(--muted)' }
  const rows = [
    ['XS', '30–32', '24–26', '33–35', '0–2'],
    ['S',  '33–34', '27–28', '36–37', '4–6'],
    ['M',  '35–36', '29–30', '38–39', '8–10'],
    ['L',  '37–39', '31–33', '40–42', '12–14'],
    ['XL', '40–42', '34–36', '43–45', '16–18'],
  ]

  return (
    <div>
      <p style={{ textAlign: 'center', fontSize: '.88rem', color: 'var(--muted)', maxWidth: 520, margin: '0 auto 2.5rem', lineHeight: 1.8, fontWeight: 300 }}>
        All measurements are in <strong>inches</strong>. We recommend measuring yourself and comparing against the chart below. When between sizes, size up — our fabrics drape beautifully with ease.
      </p>
      <table style={tableStyle}>
        <thead>
          <tr>{['Size', 'Bust', 'Waist', 'Hip', 'Western US'].map(h => <th key={h} style={th}>{h}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i} style={i === 0 ? { ...td, fontWeight: 500, color: 'var(--bark)' } : td}>{c}</td>)}</tr>)}
        </tbody>
      </table>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: 700, margin: '0 auto', padding: '2rem', background: 'var(--cream2)', borderRadius: 'var(--r)' }}>
        <div>
          <h4 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1rem', color: 'var(--bark)', marginBottom: '.8rem' }}>How to Measure</h4>
          {['Bust: Measure around the fullest part of your chest.','Waist: Measure around the narrowest point of your natural waist.','Hip: Measure around the fullest part of your hips, about 7–9″ below your waist.'].map(t => (
            <p key={t} style={{ fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.5rem', lineHeight: 1.7, fontWeight: 300 }}>→ {t}</p>
          ))}
        </div>
        <div>
          <h4 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1rem', color: 'var(--bark)', marginBottom: '.8rem' }}>Fit Notes</h4>
          {['Our kurtis are designed for a relaxed, draping fit.','Sarees are one-size — blouse sizes follow the chart above.','Co-ord sets are sold as matching top + bottom sets.'].map(t => (
            <p key={t} style={{ fontSize: '.8rem', color: 'var(--muted)', marginBottom: '.5rem', lineHeight: 1.7, fontWeight: 300 }}>→ {t}</p>
          ))}
        </div>
      </div>
    </div>
  )
}

function Sustainability() {
  const data = CONTENT.sustainability
  return (
    <>
      <p style={{ textAlign: 'center', fontSize: '.95rem', color: 'var(--muted)', maxWidth: 560, margin: '0 auto 3.5rem', lineHeight: 1.9, fontWeight: 300 }}>
        Sustainability at PhoolAura is not a strategy — it is our founding condition. Here is how we honour our pledge.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1.8rem', maxWidth: 900, margin: '0 auto' }}>
        {data.pillars.map((p, i) => (
          <div key={p.title} className={`rv d${(i % 3) + 1}`}
            style={{ padding: '2rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>{p.emoji}</div>
            <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.05rem', color: 'var(--bark)', marginBottom: '.7rem' }}>{p.title}</h3>
            <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.85, fontWeight: 300 }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </>
  )
}

function ArtisanNetwork({ onNavigate }) {
  const data = CONTENT['artisan-network']
  return (
    <>
      <p style={{ textAlign: 'center', fontSize: '.95rem', color: 'var(--muted)', maxWidth: 560, margin: '0 auto 3.5rem', lineHeight: 1.9, fontWeight: 300 }}>
        Behind every PhoolAura piece is a family who has perfected their craft over generations. We are proud to call them partners.
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: '2rem', maxWidth: 860, margin: '0 auto' }}>
        {data.artisans.map((a, i) => (
          <div key={a.name} className={`rv d${(i % 2) + 1}`}
            style={{ display: 'grid', gridTemplateColumns: '120px 1fr', gap: '1.5rem', padding: '1.5rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)', alignItems: 'center' }}>
            <div className={a.ph} style={{ height: 120, borderRadius: 'var(--r)' }} />
            <div>
              <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.05rem', color: 'var(--bark)', marginBottom: '.25rem' }}>{a.name}</div>
              <div style={{ fontSize: '.66rem', letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--muted)', marginBottom: '.6rem' }}>{a.craft}</div>
              <div style={{ fontSize: '.82rem', color: 'var(--muted)' }}>📍 {a.location}</div>
              <div style={{ fontSize: '.82rem', color: 'var(--sage)', marginTop: '.25rem' }}>👨‍👩‍👧 {a.count}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <button className="btn-g" onClick={() => onNavigate('contact')}>Partner With Us</button>
      </div>
    </>
  )
}

function GiftCards({ toast }) {
  const [selected, setSelected] = useState(2500)
  const amounts = [500, 1000, 2500, 5000, 10000]
  const [email, setEmail] = useState('')

  return (
    <div style={{ maxWidth: 660, margin: '0 auto', textAlign: 'center' }}>
      <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.9, maxWidth: 480, margin: '0 auto 2.5rem', fontWeight: 300 }}>
        Give someone the joy of choosing their own piece. PhoolAura Gift Cards are delivered by email and never expire.
      </p>
      <div style={{ padding: '2.5rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)', marginBottom: '2rem' }}>
        <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '.85rem', color: 'var(--muted)', marginBottom: '1.2rem' }}>Select Value</div>
        <div style={{ display: 'flex', gap: '.8rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {amounts.map(a => (
            <button key={a} onClick={() => setSelected(a)}
              style={{
                padding: '.7rem 1.4rem', border: `1px solid ${selected === a ? 'var(--petal)' : 'var(--border-d)'}`,
                background: selected === a ? 'var(--petal)' : 'transparent',
                color: selected === a ? '#fff' : 'var(--muted)',
                fontSize: '.82rem', cursor: 'pointer', fontFamily: 'var(--ff-sans)',
                transition: 'all .3s', borderRadius: 'var(--r)',
              }}>
              ₹{a.toLocaleString('en-IN')}
            </button>
          ))}
        </div>
        <div className="form-fld" style={{ marginBottom: '1.5rem', textAlign: 'left' }}>
          <label className="form-lbl">Recipient's Email</label>
          <input className="form-inp" type="email" placeholder="friend@email.com" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <button className="btn-p" style={{ width: '100%', justifyContent: 'center' }}
          onClick={() => { if (!email) { toast('Enter recipient email'); return } toast(`Gift card of ₹${selected.toLocaleString('en-IN')} sent! ✓`) }}>
          Purchase Gift Card
        </button>
      </div>
      <p style={{ fontSize: '.75rem', color: 'var(--light)', lineHeight: 1.7 }}>Gift cards are delivered instantly by email · Never expire · No fees</p>
    </div>
  )
}

function TrackOrder({ toast }) {
  const [val, setVal] = useState('')
  const handle = (e) => {
    e.preventDefault()
    if (!val.trim()) { toast('Please enter an order number'); return }
    toast(`Tracking ${val.toUpperCase()} — In transit to your city ✈`)
  }

  return (
    <div style={{ maxWidth: 560, margin: '0 auto', textAlign: 'center' }}>
      <p style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.9, marginBottom: '2.5rem', fontWeight: 300 }}>
        Enter your order number (found in your confirmation email) to see real-time delivery status.
      </p>
      <form onSubmit={handle} style={{ display: 'flex', gap: 0, maxWidth: 460, margin: '0 auto 3rem' }}>
        <input className="form-inp" style={{ flex: 1, borderRight: 'none' }} value={val} onChange={e => setVal(e.target.value)} placeholder="PA-2025-XXXXXX" />
        <button type="submit" className="nl-btn">Track</button>
      </form>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1rem' }}>
        {['Order Confirmed','Dispatched','In Transit','Out for Delivery'].map((s, i) => (
          <div key={s} style={{ padding: '1.2rem .8rem', background: i < 2 ? 'var(--sage-l)' : 'var(--cream2)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
            <div style={{ width: 32, height: 32, borderRadius: '50%', background: i < 2 ? 'var(--sage)' : 'var(--border)', margin: '0 auto .8rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '.8rem' }}>{i < 2 ? '✓' : (i + 1)}</div>
            <div style={{ fontSize: '.68rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)', lineHeight: 1.5 }}>{s}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Returns() {
  const data = CONTENT.returns
  return (
    <div style={{ maxWidth: 860, margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem', marginBottom: '4rem' }}>
        {data.returnSteps.map(s => (
          <div key={s.step} style={{ textAlign: 'center', padding: '2rem 1rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
            <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '2rem', color: 'var(--petal)', marginBottom: '.6rem' }}>{s.step}</div>
            <h4 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1rem', color: 'var(--bark)', marginBottom: '.6rem' }}>{s.title}</h4>
            <p style={{ fontSize: '.8rem', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{s.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ padding: '2rem', background: 'var(--cream2)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
        <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.1rem', color: 'var(--bark)', marginBottom: '1.2rem' }}>Return Policy at a Glance</h3>
        {data.returnPolicy.map(p => (
          <div key={p} style={{ display: 'flex', gap: '.8rem', marginBottom: '.7rem', fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.7 }}>
            <span style={{ color: 'var(--sage)', flexShrink: 0 }}>✓</span>{p}
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
        <a href="mailto:care@phoolaura.in" className="btn-p" style={{ display: 'inline-flex', textDecoration: 'none' }}>Initiate a Return</a>
      </div>
    </div>
  )
}

function ShippingInfo() {
  const data = CONTENT.shipping
  const th = { padding: '.7rem 1.2rem', background: 'var(--bark2)', color: 'rgba(250,246,241,.8)', fontSize: '.66rem', letterSpacing: '.16em', textTransform: 'uppercase', textAlign: 'left' }
  const td = { padding: '.85rem 1.2rem', borderBottom: '1px solid var(--border)', fontSize: '.84rem', color: 'var(--muted)', verticalAlign: 'top' }

  return (
    <div style={{ maxWidth: 760, margin: '0 auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '2.5rem' }}>
        <thead><tr>{['Destination', 'Estimated Time', 'Cost'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
        <tbody>
          {data.shippingInfo.map(r => (
            <tr key={r.zone}>
              <td style={{ ...td, color: 'var(--bark)', fontWeight: 500 }}>{r.zone}</td>
              <td style={td}>{r.time}</td>
              <td style={td}>{r.cost}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {[
        ['Order Cut-off', 'Orders placed before 2 PM IST on business days are dispatched the same day. Weekend orders ship Monday.'],
        ['Tracking', 'A tracking link is emailed and SMSed as soon as your order ships. Track anytime via our Track Order page.'],
        ['Delays', 'During peak festive seasons (Diwali, Dussehra) please allow 2–3 extra business days. We always notify you proactively.'],
        ['Damaged in Transit', 'If your parcel arrives damaged, photograph it immediately and email care@phoolaura.in. We replace at no cost, no questions.'],
      ].map(([t, b]) => (
        <div key={t} style={{ marginBottom: '1.5rem', padding: '1.2rem 1.5rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
          <div style={{ fontWeight: 500, color: 'var(--bark)', marginBottom: '.4rem', fontSize: '.85rem' }}>{t}</div>
          <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{b}</p>
        </div>
      ))}
    </div>
  )
}

function LegalPage({ data }) {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto' }}>
      {data.legal.map(s => (
        <div key={s.heading} style={{ marginBottom: '2.5rem', padding: '2rem', background: 'var(--warm)', borderRadius: 'var(--r)', border: '1px solid var(--border)' }}>
          <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.1rem', color: 'var(--bark)', marginBottom: '.8rem' }}>{s.heading}</h3>
          <p style={{ fontSize: '.85rem', color: 'var(--muted)', lineHeight: 1.85, fontWeight: 300 }}>{s.body}</p>
        </div>
      ))}
    </div>
  )
}

/* ─── Main InfoPage component ───────────────────────────────────── */
export default function InfoPage({ pageKey, onNavigate, toast }) {
  const data = CONTENT[pageKey]
  useReveal()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [pageKey])

  if (!data) {
    return (
      <div className="page" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'var(--ff-serif)', fontSize: '2rem', color: 'var(--bark)', marginBottom: '1rem' }}>Page Not Found</h2>
          <button className="btn-p" onClick={() => onNavigate('home')}>Back to Home</button>
        </div>
      </div>
    )
  }

  const renderBody = () => {
    if (pageKey === 'faq')              return <FAQ data={data} />
    if (pageKey === 'contact')         return <ContactForm toast={toast} />
    if (pageKey === 'size-guide')      return <SizeGuide />
    if (pageKey === 'sustainability')  return <Sustainability />
    if (pageKey === 'artisan-network') return <ArtisanNetwork onNavigate={onNavigate} />
    if (pageKey === 'gift-cards')      return <GiftCards toast={toast} />
    if (pageKey === 'track-order')     return <TrackOrder toast={toast} />
    if (pageKey === 'returns')         return <Returns />
    if (pageKey === 'shipping')        return <ShippingInfo />
    if (pageKey === 'privacy' || pageKey === 'terms') return <LegalPage data={data} />
    return null
  }

  return (
    <div className="page">
      {/* Page header */}
      <div style={{ background: 'var(--warm)', borderBottom: '1px solid var(--border)', padding: '4rem 0 3rem', textAlign: 'center' }}>
        <div className="container">
          <div className="eyebrow rv" style={{ marginBottom: '.8rem' }}>{data.eyebrow}</div>
          <h1 className="rv d1" style={{ fontFamily: 'var(--ff-serif)', fontSize: 'clamp(1.8rem,3.5vw,3rem)', fontWeight: 300, color: 'var(--bark)', lineHeight: 1.1 }}>
            {data.title}
          </h1>
          <p className="rv d2" style={{ fontSize: '.88rem', color: 'var(--muted)', marginTop: '.8rem', fontWeight: 300 }}>
            {data.subtitle}
          </p>
        </div>
      </div>

      {/* Body */}
      <section className="sec" style={{ background: 'var(--cream)' }}>
        <div className="container">
          {renderBody()}
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
