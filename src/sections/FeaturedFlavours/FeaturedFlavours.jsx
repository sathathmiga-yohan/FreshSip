import { useRef } from 'react'
import { useScrollReveal } from '../../components/animations/useScrollReveal.js'
import './FeaturedFlavours.css'

export default function FeaturedFlavours() {
  const section = useRef(null)
  useScrollReveal(section)

  return (
    <section ref={section} id="featured-flavours" className="flavours-intro" aria-labelledby="featured-flavours-title">
      <div className="flavours-intro__copy">
        <p className="home-eyebrow" data-reveal>SQUEEZED FROM NATURE</p>
        <h2 id="featured-flavours-title" className="home-heading" data-reveal>Discover Our Drinks</h2>
        <p className="home-copy" data-reveal>Six refreshing ways to enjoy orange.</p>
      </div>
    </section>
  )
}
