import { useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useScrollReveal(sectionRef) {
  useEffect(() => {
    const section = sectionRef.current
    const media = gsap.matchMedia()

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(section.querySelectorAll('[data-reveal]'), {
        y: 18,
        opacity: 0,
        stagger: 0.08,
        duration: 0.7,
        ease: 'power2.out',
        scrollTrigger: { trigger: section, start: 'top 84%', once: true },
      })

      const photo = section.querySelector('[data-photo-drift]')
      if (photo) {
        gsap.fromTo(photo, { yPercent: -3 }, {
          yPercent: 3,
          ease: 'none',
          scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
        })
      }
    }, section)

    return () => media.revert()
  }, [sectionRef])
}
