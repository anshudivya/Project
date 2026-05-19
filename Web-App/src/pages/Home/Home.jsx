import { useEffect } from 'react'
import Hero from './Hero'
import Marquee from './Marquee'
import SilhouettesGrid from './SilhouettesGrid'
import NatureStrip from './NatureStrip'
import ProductsSection from './ProductsSection'
import Testimonial from './Testimonial'
import InstagramGrid from './InstagramGrid'
import Newsletter from './Newsletter'
import Footer from '../../components/Footer'
import { useReveal } from '../../hooks/useReveal'

export default function Home({ onNavigate, toast }) {
  useReveal()

  useEffect(() => {
    window.scrollTo({ top: 0 })
  }, [])

  return (
    <div className="page">
      <Hero onNavigate={onNavigate} />
      <Marquee />
      <SilhouettesGrid onNavigate={onNavigate} />
      <NatureStrip onNavigate={onNavigate} />
      <ProductsSection onNavigate={onNavigate} />
      <Testimonial />
      <InstagramGrid />
      <Newsletter toast={toast} />
      <Footer onNavigate={onNavigate} />
    </div>
  )
}
