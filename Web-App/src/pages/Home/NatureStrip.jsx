export default function NatureStrip({ onNavigate }) {
  return (
    <section className="nature" id="sec-story">
      <div className="nature-img">
        <div className="nature-ph">
          <svg className="fl-svg" viewBox="0 0 400 460" xmlns="http://www.w3.org/2000/svg">
            <g transform="translate(200,180)" opacity=".28">
              {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => (
                <ellipse key={deg} cx="0" cy="-65" rx="26" ry="60" fill="#fff" transform={`rotate(${deg})`} />
              ))}
              <circle cx="0" cy="0" r="36" fill="rgba(201,138,125,.5)" />
              <circle cx="0" cy="0" r="18" fill="rgba(250,246,241,.6)" />
            </g>
            {[290, 262, 234, 206].map((y, i) => (
              <rect key={y} x={60 + i * 10} y={y} width={280 - i * 20} height="28" rx="2"
                fill={`rgba(255,255,255,${0.12 - i * 0.02})`} />
            ))}
            <g transform="translate(130,300)">
              <circle cx="0" cy="0" r="18" fill="rgba(232,180,176,.7)" />
              <circle cx="0" cy="0" r="8" fill="rgba(255,255,255,.8)" />
            </g>
            <g transform="translate(215,295)">
              <circle cx="0" cy="0" r="14" fill="rgba(232,180,176,.6)" />
              <circle cx="0" cy="0" r="6" fill="rgba(255,255,255,.7)" />
            </g>
            <g transform="translate(170,305)">
              <circle cx="0" cy="0" r="10" fill="rgba(232,200,180,.5)" />
            </g>
          </svg>
        </div>
      </div>

      <div className="nature-cnt">
        <div className="eyebrow rv" style={{ marginBottom: '1rem' }}>Our Philosophy</div>
        <h2 className="nature-title rv d1">
          The Breath of <em>Nature</em><br />in Every Stitch
        </h2>
        <p className="nature-desc rv d2">
          PhoolAura was born from a simple desire: to harmonise the timeless beauty of Indian silhouettes
          with the lightness of nature. Each piece is a tribute to the organic textures found in botanical landscapes.
        </p>
        <blockquote className="nature-quote rv d3">
          "Luxury is not about excess. It is about the feeling of soft linen against skin on a quiet summer morning."
        </blockquote>
        <button className="btn-g rv d4" onClick={() => onNavigate('about')}>Read Our Story</button>
      </div>
    </section>
  )
}
