import { useEffect } from 'react'
import { useReveal } from '../../hooks/useReveal'
import Footer from '../../components/Footer'

const MILESTONES = [
  { year: '1978', title: 'Roots in Jaipur', desc: "Our founding family began weaving in the blue city's old quarters, inheriting block-print traditions spanning three generations." },
  { year: '1995', title: 'The Silk Route', desc: "PhoolAura introduced its first Chanderi silk line, connecting Madhya Pradesh's finest weavers with a pan-India audience." },
  { year: '2008', title: 'Botanical Language', desc: "A collaboration with botanical artists gave birth to our signature floral motifs — each piece telling a story of a flower in bloom." },
  { year: '2016', title: 'Sustainable Pledge', desc: "We transitioned to 100% natural dyes and GOTS-certified organic fabrics, setting a new benchmark for ethical Indian fashion." },
  { year: '2021', title: 'Digital Heritage', desc: "PhoolAura opened its digital atelier — bringing handcrafted Indian silhouettes to women across the globe." },
  { year: '2025', title: 'Crafted with Grace', desc: "Today, we work with 240+ artisan families and remain committed to slow fashion, fair wages, and the enduring beauty of hand-craft." },
]

const CRAFT_ITEMS = [
  { title: 'Block Printing',    ph: 'ph1', desc: 'A 500-year-old practice using hand-carved wooden blocks and natural dyes, each print stamped with breath and intention.' },
  { title: 'Chanderi Weaving', ph: 'ph6', desc: 'Born in the Bundeli heartland — fine-count silk interwoven with pure zari threads on traditional pit looms.' },
  { title: 'Kantha Embroidery', ph: 'ph3', desc: 'Running stitch embroidery layered over fine mul cotton, each motif a tribute to the women who stitched stories into cloth.' },
  { title: 'Bandhani Tie-dye',  ph: 'ph8', desc: 'Thousands of tiny pinches of fabric tied by hand, then submerged in vibrant natural dye baths for sunburst patterns.' },
]

export default function Heritage({ onNavigate }) {
  useReveal()
  useEffect(() => { window.scrollTo({ top: 0 }) }, [])

  return (
    <div className="page">
      {/* Hero banner */}
      <div style={{ position: 'relative', minHeight: '60vh', background: 'linear-gradient(155deg,#3D5243,#2A3D30)', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: .12, pointerEvents: 'none' }} viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg">
          {[0,60,120,180,240,300].map(deg => (
            <ellipse key={deg} cx="600" cy="300" rx="80" ry="200" fill="#fff" transform={`rotate(${deg},600,300)`} />
          ))}
          <circle cx="600" cy="300" r="80" fill="rgba(201,169,110,.7)" />
          {[0,45,90,135,180,225,270,315].map(deg => (
            <ellipse key={deg} cx="150" cy="150" rx="40" ry="100" fill="#fff" transform={`rotate(${deg},150,150)`} />
          ))}
          <circle cx="150" cy="150" r="40" fill="rgba(201,169,110,.5)" />
        </svg>
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="eyebrow rv" style={{ color: 'rgba(255,255,255,.5)', marginBottom: '1rem' }}>Heritage · Est. 1978</div>
          <h1 className="rv d1" style={{ fontFamily: 'var(--ff-serif)', fontSize: 'clamp(2.5rem,5vw,5rem)', fontWeight: 300, color: '#fff', lineHeight: 1.05 }}>
            Woven from<br /><em style={{ fontStyle: 'italic', color: 'var(--petal-l)' }}>History</em>
          </h1>
          <p className="rv d2" style={{ fontSize: '.95rem', color: 'rgba(255,255,255,.65)', maxWidth: 460, lineHeight: 1.9, marginTop: '1.5rem', fontWeight: 300 }}>
            Three generations of craft knowledge, a thousand artisan hands, and an unwavering commitment to the living heritage of Indian textiles.
          </p>
          <div style={{ display: 'flex', gap: '3rem', marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,.12)' }} className="rv d3">
            {[['240+','Artisan families'],['48','Signature motifs'],['45+','Years of heritage']].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '2rem', color: '#fff', lineHeight: 1 }}>{n}</div>
                <div style={{ fontSize: '.72rem', color: 'rgba(255,255,255,.5)', marginTop: '.3rem', fontWeight: 300 }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Timeline */}
      <section className="sec" style={{ background: 'var(--warm)' }}>
        <div className="container">
          <div className="eyebrow rv" style={{ textAlign: 'center', marginBottom: '.8rem' }}>Our Journey</div>
          <h2 className="rv d1 sec-title" style={{ textAlign: 'center', marginBottom: '4rem' }}>A Legacy in <em>Thread</em></h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: 0, position: 'relative', maxWidth: 740, margin: '0 auto' }}>
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'var(--border)', transform: 'translateX(-50%)' }} />
            {MILESTONES.map((m, i) => (
              <div key={m.year} className={`rv${i % 4 < 2 ? ' d' + ((i % 2) + 1) : ''}`}
                style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '3rem', alignItems: 'center' }}>
                {i % 2 === 0 ? (
                  <>
                    <div style={{ textAlign: 'right', paddingRight: '2rem' }}>
                      <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '2.5rem', color: 'var(--petal)', lineHeight: 1 }}>{m.year}</div>
                      <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.15rem', color: 'var(--bark)', margin: '.4rem 0' }}>{m.title}</div>
                      <p style={{ fontSize: '.83rem', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{m.desc}</p>
                    </div>
                    <div style={{ paddingLeft: '2rem' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--petal)', border: '3px solid var(--warm)', boxShadow: '0 0 0 2px var(--petal-l)', marginLeft: -6, marginTop: 8 }} />
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ textAlign: 'right', paddingRight: '2rem' }}>
                      <div style={{ width: 12, height: 12, borderRadius: '50%', background: 'var(--petal)', border: '3px solid var(--warm)', boxShadow: '0 0 0 2px var(--petal-l)', marginLeft: 'auto', marginRight: -6, marginTop: 8 }} />
                    </div>
                    <div style={{ paddingLeft: '2rem' }}>
                      <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '2.5rem', color: 'var(--petal)', lineHeight: 1 }}>{m.year}</div>
                      <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1.15rem', color: 'var(--bark)', margin: '.4rem 0' }}>{m.title}</div>
                      <p style={{ fontSize: '.83rem', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{m.desc}</p>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Craft techniques */}
      <section className="sec" style={{ background: 'var(--cream2)' }}>
        <div className="container">
          <div className="eyebrow rv" style={{ textAlign: 'center', marginBottom: '.8rem' }}>Living Craft</div>
          <h2 className="rv d1 sec-title" style={{ textAlign: 'center', marginBottom: '.5rem' }}>Techniques <em>in our DNA</em></h2>
          <p className="rv d2" style={{ textAlign: 'center', fontSize: '.85rem', color: 'var(--muted)', maxWidth: 400, margin: '.5rem auto 3rem', fontWeight: 300 }}>
            Every PhoolAura piece is born from one of these four ancient craft traditions.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '1.5rem' }}>
            {CRAFT_ITEMS.map((c, i) => (
              <div key={c.title} className={`rv d${i + 1}`}>
                <div className={c.ph} style={{ height: 240, borderRadius: 'var(--r)', marginBottom: '1.2rem', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.5rem 1rem 1rem', background: 'linear-gradient(transparent,rgba(44,26,23,.5))' }}>
                    <div style={{ fontFamily: 'var(--ff-serif)', fontSize: '1rem', color: '#fff' }}>{c.title}</div>
                  </div>
                </div>
                <p style={{ fontSize: '.82rem', color: 'var(--muted)', lineHeight: 1.8, fontWeight: 300 }}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote section */}
      <section style={{ padding: '6rem 3rem', background: 'var(--rose-bg)', textAlign: 'center' }}>
        <blockquote className="rv" style={{ fontFamily: 'var(--ff-serif)', fontStyle: 'italic', fontSize: 'clamp(1.2rem,2vw,1.8rem)', color: '#fff', lineHeight: 1.7, maxWidth: 680, margin: '0 auto 2rem' }}>
          "We do not sell fabric. We carry forward the memory of every hand that touched the loom before us."
        </blockquote>
        <div className="rv d1" style={{ fontSize: '.78rem', letterSpacing: '.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)' }}>
          Ananya Sharma, Founder · PhoolAura
        </div>
      </section>

      {/* CTA */}
      <section style={{ padding: '5rem 3rem', background: 'var(--warm)', textAlign: 'center' }}>
        <h2 className="rv sec-title" style={{ marginBottom: '1rem' }}>Wear the <em>Heritage</em></h2>
        <p className="rv d1" style={{ fontSize: '.88rem', color: 'var(--muted)', maxWidth: 380, margin: '0 auto 2rem', fontWeight: 300 }}>
          Every thread tells a story. Find yours in our Heritage Edit collection.
        </p>
        <button className="btn-p rv d2" onClick={() => onNavigate('collections', null, 'heritage-edit')}>
          Explore Heritage Edit
        </button>
      </section>

      <Footer onNavigate={onNavigate} />
    </div>
  )
}
