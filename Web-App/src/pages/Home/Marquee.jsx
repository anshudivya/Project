const ITEMS = [
  'Crafted with Grace',
  'Floral Heritage',
  'Sustainable Silk',
  'Handwoven in India',
  'Summer Collection 2025',
  'Breathe in Beauty',
]

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className="mq-bar">
      <div className="mq-track">
        {doubled.map((item, i) => (
          <span key={i}>
            <span className="mq-item">{item}</span>
            <span className="mq-dot">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
