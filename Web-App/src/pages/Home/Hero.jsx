export default function Hero({ onNavigate }) {
  return (
    <section className="hero">
      {/* Left panel */}
      <div className="hero-l">
        <svg className="hero-leaf-svg" viewBox="0 0 300 500" xmlns="http://www.w3.org/2000/svg">
          <g fill="#8FA888">
            <ellipse cx="200" cy="80" rx="55" ry="120" transform="rotate(-22,200,80)" />
            <ellipse cx="165" cy="230" rx="40" ry="90" transform="rotate(12,165,230)" />
            <ellipse cx="235" cy="310" rx="30" ry="70" transform="rotate(-8,235,310)" />
            <ellipse cx="140" cy="380" rx="22" ry="50" transform="rotate(18,140,380)" />
          </g>
        </svg>
        <div className="hero-cnt">
          <div className="hero-eyebrow eyebrow rv">Purely Refined · Curated with Care</div>
          <h1 className="hero-title rv d1">
            Crafted with<br /><em>Grace</em>
          </h1>
          <p className="hero-desc rv d2">
            Experience the inherent touch of pure hand-woven silks and breathable linens, designed for the
            Indian woman who values timeless elegance.
          </p>
          <div className="hero-ctas rv d3">
            <button className="btn-p" onClick={() => onNavigate('collections')}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="16" />
                <line x1="8" y1="12" x2="16" y2="12" />
              </svg>
              Shop Collection
            </button>
            <button className="btn-g" onClick={() => onNavigate('about')}>Our Story</button>
          </div>
          <div className="hero-stats rv d4">
            <div>
              <div className="stat-num">2,000+</div>
              <div className="stat-lbl">Happy customers</div>
            </div>
            <div style={{ width: '1px', height: '44px', background: 'var(--border)' }} />
            <div>
              <div className="stat-num">48</div>
              <div className="stat-lbl">Floral designs</div>
            </div>
            <div style={{ width: '1px', height: '44px', background: 'var(--border)' }} />
            <div>
              <div className="stat-num">100%</div>
              <div className="stat-lbl">Natural fabrics</div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel */}
      <div className="hero-r">
        <div className="hero-model-art">
          <svg className="hero-leaf-bg" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <g fill="#8C5A51">
              <ellipse cx="320" cy="50" rx="50" ry="120" transform="rotate(-18,320,50)" />
              <ellipse cx="360" cy="180" rx="35" ry="85" transform="rotate(-5,360,180)" />
              <ellipse cx="270" cy="90" rx="28" ry="68" transform="rotate(-32,270,90)" />
            </g>
            <g fill="#A8B5A0" opacity=".5">
              <ellipse cx="60" cy="350" rx="38" ry="88" transform="rotate(22,60,350)" />
              <ellipse cx="30" cy="220" rx="24" ry="58" transform="rotate(30,30,220)" />
            </g>
          </svg>

          <div className="hero-fig">
            <svg width="100%" height="100%" viewBox="0 0 200 380" style={{ position: 'absolute', inset: 0 }}>
              <ellipse cx="100" cy="48" rx="32" ry="36" fill="rgba(220,185,175,.5)" />
              <rect x="52" y="80" width="96" height="200" rx="12" fill="rgba(196,135,122,.4)" />
              <rect x="56" y="280" width="38" height="90" rx="6" fill="rgba(180,120,108,.35)" />
              <rect x="106" y="280" width="38" height="90" rx="6" fill="rgba(180,120,108,.35)" />
              <path d="M52,100 Q18,140 20,200" stroke="rgba(196,135,122,.35)" strokeWidth="22" strokeLinecap="round" fill="none" />
              <path d="M148,100 Q182,140 180,200" stroke="rgba(196,135,122,.35)" strokeWidth="22" strokeLinecap="round" fill="none" />
              <g transform="translate(100,170)" opacity=".35">
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(0)" />
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(60)" />
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(120)" />
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(180)" />
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(240)" />
                <ellipse cx="0" cy="-18" rx="7" ry="16" fill="#fff" transform="rotate(300)" />
                <circle cx="0" cy="0" r="9" fill="rgba(201,169,110,.8)" />
              </g>
            </svg>
          </div>

          <div className="hero-float">
            <div className="float-label">Bestseller</div>
            <div className="float-val">Rose Silk Kurti Set</div>
          </div>
        </div>
      </div>
    </section>
  )
}
