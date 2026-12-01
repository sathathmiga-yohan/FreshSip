import gsap from 'gsap'

export function animateHero(hero) {
  const media = gsap.matchMedia()

  media.add('(prefers-reduced-motion: no-preference)', () => {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } })
    timeline.from('[data-hero-copy]', { opacity: 0, y: 18, duration: 0.65, stagger: 0.09 })

    const splash = hero.querySelector('.hero__layer--splash img')
    const bottle = hero.querySelector('.hero__layer--bottle img')

    if (splash) timeline.from(splash, { opacity: 0, scale: 0.82, duration: 0.9 }, 0.12)
    if (bottle) timeline.from(bottle, { opacity: 0, y: 42, rotate: -9, duration: 0.95 }, 0.22)
  }, hero)

  return () => media.revert()
}
