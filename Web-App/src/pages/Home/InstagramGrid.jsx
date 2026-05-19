const IG_ITEMS = ['ph1', 'ph6', 'ph3', 'ph8', 'ph5']

export default function InstagramGrid() {
  return (
    <section className="sec" style={{ background: 'var(--warm)' }}>
      <div className="container">
        <div className="sec-hd rv">
          <div>
            <div className="eyebrow" style={{ marginBottom: '.4rem' }}>@PhoolAura · Instagram</div>
            <h2 className="sec-title">Living with <em>PhoolAura</em></h2>
          </div>
          <span className="view-all">Follow ↗</span>
        </div>

        <div className="ig-grid">
          {IG_ITEMS.map((ph, i) => (
            <div key={i} className={`ig-item rv${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}>
              <div className={`bg ${ph}`} style={{ width: '100%', height: '100%', minHeight: '150px' }} />
              <div className="ig-ov">♡</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
