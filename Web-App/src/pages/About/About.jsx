import { useEffect } from 'react'
import { useReveal } from '../../hooks/useReveal'
import Footer from '../../components/Footer'

const VALUES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
    title: 'Ethical Craft',
    desc: 'We pay above-market wages and provide full-time employment to every artisan in our network — no piece-work, no precarity.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M2 20h20M4 20V10l8-6 8 6v10" /><path d="M10 20v-5h4v5" />
      </svg>
    ),
    title: 'Rooted Community',
    desc: 'Our production never moves offshore. Every PhoolAura piece is made within 200 km of Jaipur, supporting local economies.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" />
      </svg>
    ),
    title: 'Slow Fashion',
    desc: 'We release four collections a year — never more. Scarcity is intentional; we believe in making things that last decades.',
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
        <circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" />
      </svg>
    ),
    title: 'Timeless Design',
    desc: 'We design for your wardrobe in ten years. No trend-chasing — only silhouettes that evolve gracefully with their wearer.',
  },
]

const TEAM = [
  { name: 'Ananya Sharma',  role: 'Founder & Creative Director', ph: 'ph3' },
  { name: 'Rohan Mehra',    role: 'Head of Artisan Partnerships',  ph: 'ph1' },
  { name: 'Priya Kapoor',   role: 'Lead Designer',                 ph: 'ph8' },
  { name: 'Suresh Nair',    role: 'Head of Sustainability',        ph: 'ph5' },
]

export default function About({ onNavigate }) {
  useReveal()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="page">
      {/* Hero */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: '75vh', overflow: 'hidden' }}>
        <div style={{ background: 'var(--warm)', display: 'flex', alignItems: 'center', padding: '5rem 3rem 5rem 6rem' }}>
          <div>
            <div className="eyebrow rv" style={{ marginBottom: '1rem' }}>About Us · PhoolAura</div>
            <h1 className="rv d1" style={{ fontFamily: 'var(--ff-serif)', fontSize: 'clamp(2.2rem,4vw,4rem)', fontWeight: 300, color: 'var(--bark)', lineHeight: 1.1 }}>
              Born from a <em style={{ fontStyle: 'italic', color: 'var(--petal)' }}>Quiet Love</em><br />of Indian Craft
            </h1>
            <p className="rv d2" style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.95, maxWidth: 420, marginTop: '1.5rem', fontWeight: 300 }}>
              PhoolAura began in a modest Jaipur studio in 1978 — a young weaver named Ananya and a single block-print press.
              Today, we are a collective of 240 artisan families and a brand trusted by women across India and beyond.
            </p>
            <p className="rv d3" style={{ fontSize: '.9rem', color: 'var(--muted)', lineHeight: 1.95, maxWidth: 420, marginTop: '1rem', fontWeight: 300 }}>
              But our soul has never changed: we believe that every piece of clothing should carry intention, tell a story, and be worthy of heirloom status.
            </p>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }} className="rv d4">
              <button className="btn-p" onClick={() => onNavigate('heritage')}>Our Heritage</button>
              <button className="btn-g" onClick={() => onNavigate('artisan-network')}>Meet the Artisans</button>
            </div>
          </div>
        </div>
        <div style={{ background: 'linear-gradient(155deg,#C8A882,#A88060)', position: 'relative', overflow: 'hidden' }}>
          <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: .15, pointerEvents: 'none' }} viewBox="0 0 600 700" xmlns="http://www.w3.org/2000/svg">
            {[0,40,80,120,160,200,240,280,320].map(deg => (
              <ellipse key={deg} cx="300" cy="350" rx="80" ry="200" fill="#fff" transform={`rotate(${deg},300,350)`} />
            ))}
            <circle cx="300" cy="350" r="100" fill="rgba(201,138,125,.5)" />
          </svg>
          <div style={{ position: 'absolute', bottom: '8%', left: '8%', right: '8%', background: 'rgba(247,244,239,.9)', padding: '1.5rem 2rem', borderRadius: 'var(--r)' }}>
            <div style={{ fontFamily: 'var(--ff-serif)', fontStyle: 'italic', fontSize: '.95rem', color: 'var(--bark)', lineHeight: 1.7 }}>
              "I started with a press, a block, and the colours of Rajasthan outside my window.
              Everything I make is still an attempt to capture that first morning light."
            </div>
            <div style={{ fontSize: '.7rem', letterSpacing: '.14em', textTransform: 'uppercase', color: 'var(--muted)', marginTop: '.8rem' }}>
              Ananya Sharma, Founder
            </div>
          </div>
        </div>
      </div>

      {/* Values */}
      <section className="sec" style={{ background: 'var(--cream2)' }}>
        <div className="container">
          <div className="eyebrow rv" style={{ textAlign: 'center', marginBottom: '.8rem' }}>What We Stand For</div>
          <h2 className="rv d1 sec-title" style={{ textAlign: 'center', marginBottom: '3.5rem' }}>Our <em>Values</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem' }}>
            {VALUES.map((v, i) => (
              <div key={v.title} className={`rv d${i + 1}`} style={{ textAlign: 'center', padding: '2rem 1.5rem', background: 'var(--warm)', borderRadius: 'var(--r)' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--cream2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.2rem', color: 'var(--petal)' }}>
                  {v.icon}
                </div>
                <h3 style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.1rem', color: 'var(--bark)', marginBottom: '.7rem', fontWeight: 400 }}>{v.title}</h3>
                <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.85, fontWeight: 300 }}>{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <div style={{ background: 'var(--rose-bg)', padding: '3.5rem 3rem' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5,1fr)', gap: '2rem', textAlign: 'center' }}>
            {[['1978','Founded in Jaipur'],['240+','Artisan families'],['48','Signature motifs'],['100%','Natural fabrics'],['0','Fast-fashion seasons']].map(([n, l]) => (
              <div key={l} className="rv">
                <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '2.2rem', color: '#fff', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: '.7rem', color: 'rgba(255,255,255,.55)', marginTop: '.4rem', fontWeight: 300 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Team */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="container">
          <div className="eyebrow rv" style={{ textAlign: 'center', marginBottom: '.8rem' }}>The People Behind the Craft</div>
          <h2 className="rv d1 sec-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Meet the <em>Team</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '2rem' }}>
            {TEAM.map((m, i) => (
              <div key={m.name} className={`rv d${i + 1}`} style={{ textAlign: 'center' }}>
                <div className={m.ph} style={{ height: 260, borderRadius: '50% 50% 4px 4px', marginBottom: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                  <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: .2 }} viewBox="0 0 200 260">
                    <ellipse cx="100" cy="80" rx="42" ry="50" fill="rgba(250,246,241,.7)" />
                    <rect x="40" y="120" width="120" height="140" rx="10" fill="rgba(250,246,241,.4)" />
                  </svg>
                </div>
                <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.05rem', color: 'var(--bark)', marginBottom: '.25rem' }}>{m.name}</div>
                <div style={{ fontSize: '.7rem', letterSpacing: '.1em', textTransform: 'uppercase', color: 'var(--muted)' }}>{m.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 3rem', background: 'var(--cream2)', textAlign: 'center' }}>
        <h2 className="rv sec-title" style={{ marginBottom: '1rem' }}>Ready to wear a <em>story</em>?</h2>
        <p className="rv d1" style={{ fontSize: '.88rem', color: 'var(--muted)', maxWidth: 380, margin: '0 auto 2rem', fontWeight: 300 }}>
          Explore our latest collection or learn how we source our materials sustainably.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }} className="rv d2">
          <button className="btn-p" onClick={() => onNavigate('collections')}>Shop Now</button>
          <button className="btn-g" onClick={() => onNavigate('sustainability')}>Sustainability</button>
        </div>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
