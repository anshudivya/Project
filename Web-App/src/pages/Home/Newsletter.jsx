import { useState } from 'react'

export default function Newsletter({ toast }) {
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email || !email.includes('@')) {
      toast('Please enter a valid email')
      return
    }
    toast('Welcome to the Inner Circle ✿')
    setEmail('')
  }

  return (
    <section className="nl">
      <div className="eyebrow rv" style={{ marginBottom: '1rem' }}>Join Our Inner Circle</div>
      <h2 className="nl-title rv d1">Stay Rooted in <em>Grace</em></h2>
      <p className="nl-sub rv d2">
        Be among the first to experience new collections, heritage stories, and exclusive access to limited pieces.
      </p>
      <form className="nl-form rv d3" onSubmit={handleSubmit}>
        <input
          className="nl-input"
          type="email"
          placeholder="Your email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="nl-btn" type="submit">Join Us</button>
      </form>
    </section>
  )
}
