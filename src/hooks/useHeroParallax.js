import { useEffect } from 'react'
import gsap from 'gsap'

export function useHeroParallax(heroRef) {
  useEffect(() => {
    const hero = heroRef.current
    const media = gsap.matchMedia()

    media.add('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const layers = Array.from(hero.querySelectorAll('[data-depth]'), (element) => ({
        depth: Number(element.dataset.depth),
        x: gsap.quickTo(element, 'x', { duration: 0.8, ease: 'power3.out' }),
        y: gsap.quickTo(element, 'y', { duration: 0.8, ease: 'power3.out' }),
      }))

      function move(event) {
        const bounds = hero.getBoundingClientRect()
        const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2
        const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2
        layers.forEach((layer) => {
          layer.x(x * layer.depth)
          layer.y(y * layer.depth)
        })
      }

      function reset() {
        layers.forEach(({ x, y }) => {
          x(0)
          y(0)
        })
      }

      hero.addEventListener('pointermove', move)
      hero.addEventListener('pointerleave', reset)
      return () => {
        hero.removeEventListener('pointermove', move)
        hero.removeEventListener('pointerleave', reset)
      }
    }, hero)

    return () => media.revert()
  }, [heroRef])
}
