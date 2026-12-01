import { useEffect } from 'react'
import Hero from '../sections/Hero/Hero.jsx'
import FeaturedFlavours from '../sections/FeaturedFlavours/FeaturedFlavours.jsx'
import JuiceCarousel from '../sections/JuiceCarousel/JuiceCarousel.jsx'
import AboutUs from '../sections/AboutUs/AboutUs.jsx'
import Contact from '../sections/Contact/Contact.jsx'

export default function Home() {
  useEffect(() => { document.title = 'FreshSip' }, [])
  return (
    <>
      <Hero />
      <FeaturedFlavours />
      <JuiceCarousel />
      <AboutUs />
      <Contact />
    </>
  )
}
