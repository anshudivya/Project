export default function Testimonial() {
  return (
    <section className="testi">
      <div className="testi-logo rv">PhoolAura</div>
      <blockquote className="testi-text rv d1">
        "I haven't felt this comfortable and elegant in ages. The fabric breathes with me, and the design is
        so subtle yet impactful. PhoolAura is truly a sanctuary for those of us who love minimal luxury."
      </blockquote>
      <div className="testi-auth rv d2">
        <div className="testi-av">
          <svg width="40" height="40" viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="20" fill="#E8C5BC" />
            <ellipse cx="20" cy="17" rx="8" ry="9" fill="#C4877A" opacity=".6" />
            <ellipse cx="20" cy="38" rx="14" ry="10" fill="#C4877A" opacity=".4" />
          </svg>
        </div>
        <div>
          <div className="testi-name">Sophia Malhotra</div>
          <div className="testi-handle">Verified Customer · Jaipur</div>
        </div>
      </div>
    </section>
  )
}
