export default function SilhouettesGrid({ onNavigate }) {
  return (
    <section className="sec" id="sec-collections" style={{ background: 'var(--warm)' }}>
      <div className="container">
        <div className="sec-hd rv">
          <div>
            <h2 className="sec-title">Explore Silhouettes</h2>
            <p className="sec-sub">Discover pieces woven for every kind of grace</p>
          </div>
          <span className="view-all" onClick={() => onNavigate('collections')}>View All</span>
        </div>

        <div className="sil-grid">
          {/* Main large card */}
          <div className="sil-card rv" onClick={() => onNavigate('category', null, 'sarees')}>
            <div className="sil-bg ph1" style={{ minHeight: '420px', position: 'relative' }}>
              <svg className="fl-svg" viewBox="0 0 300 420" xmlns="http://www.w3.org/2000/svg">
                <g transform="translate(220,110)" opacity=".28">
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                    <ellipse key={deg} cx="0" cy="-55" rx="22" ry="50" fill="#fff" transform={`rotate(${deg})`} />
                  ))}
                  <circle cx="0" cy="0" r="28" fill="rgba(201,138,125,.6)" />
                </g>
                <g transform="translate(70,310)" opacity=".18">
                  {[0, 60, 120, 180, 240, 300].map((deg) => (
                    <ellipse key={deg} cx="0" cy="-32" rx="13" ry="28" fill="#fff" transform={`rotate(${deg})`} />
                  ))}
                  <circle cx="0" cy="0" r="17" fill="rgba(201,169,110,.7)" />
                </g>
                <path d="M150,420 Q120,300 100,200 Q80,150 100,100" stroke="rgba(255,255,255,.2)" strokeWidth="2.5" fill="none" />
                <ellipse cx="102" cy="130" rx="18" ry="38" fill="rgba(255,255,255,.12)" transform="rotate(-18,102,130)" />
              </svg>
            </div>
            <div className="sil-lbl">
              <div className="nm">Heritage Sets</div>
              <div className="sm">Saree & Dupatta</div>
            </div>
          </div>

          {/* Right column */}
          <div className="sil-right">
            <div className="sil-card rv d1" onClick={() => onNavigate('category', null, 'kurta-sets')}>
              <div className="sil-bg ph2" style={{ minHeight: '190px', position: 'relative' }}>
                <svg className="fl-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <g transform="translate(100,100)" opacity=".22">
                    {[0, 72, 144, 216, 288].map((deg) => (
                      <ellipse key={deg} cx="0" cy="-38" rx="15" ry="33" fill="#fff" transform={`rotate(${deg})`} />
                    ))}
                    <circle cx="0" cy="0" r="20" fill="rgba(201,169,110,.7)" />
                  </g>
                </svg>
              </div>
              <div className="sil-lbl">
                <div className="nm">Kurtis</div>
                <div className="sm">New Arrivals</div>
              </div>
            </div>

            <div className="sil-card rv d2" onClick={() => onNavigate('category', null, 'new-arrivals')}>
              <div className="sil-bg ph3" style={{ minHeight: '190px', position: 'relative' }}>
                <svg className="fl-svg" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                  <g transform="translate(100,100)" opacity=".2">
                    {[0, 60, 120, 180, 240, 300].map((deg) => (
                      <ellipse key={deg} cx="0" cy="-35" rx="14" ry="30" fill="#fff" transform={`rotate(${deg})`} />
                    ))}
                    <circle cx="0" cy="0" r="18" fill="rgba(201,138,125,.6)" />
                  </g>
                </svg>
              </div>
              <div className="sil-lbl">
                <div className="nm">New Arrivals</div>
              </div>
            </div>

            <div className="sil-card rv d3" style={{ minHeight: 0, flex: '0 0 auto', cursor: 'pointer' }} onClick={() => onNavigate('collections')}>
              <div className="sil-star">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                </svg>
                <span>Bestsellers</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
