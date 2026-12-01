import { useEffect, useRef } from 'react'
import { ArrowRight, Droplet, FlaskConical, Leaf } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { Link } from 'react-router'
import { animateHero } from '../../components/animations/heroEntrance.js'
import { useHeroParallax } from '../../hooks/useHeroParallax.js'
import './Hero.css'

const MotionLink = motion.create(Link)

const layers = [
  { name: 'splash', file: 'splashes/orange-splash.webp', width: 1800, height: 1400, depth: 4 },
  { name: 'droplets', file: 'splashes/orange-droplets.webp', width: 1800, height: 1400, depth: 5 },
  { name: 'bottle', file: 'products/freshsip-orange-bottle.webp', width: 960, height: 1600, depth: 6, alt: 'FreshSip orange juice bottle' },
  { name: 'half', file: 'fruits/orange-half.webp', width: 800, height: 650, depth: 7 },
  { name: 'slice', file: 'fruits/orange-slice.webp', width: 650, height: 500, depth: 11 },
  { name: 'leaf-back', file: 'fruits/leaf-back.webp', width: 400, height: 300, depth: 8 },
]

const foreground = [
  { name: 'edge-leaf-left', source: 'leaf-back', depth: 14 },
  { name: 'edge-leaf-right', file: 'fruits/leaf-front.webp', width: 500, height: 350, depth: 17 },
  { name: 'edge-fruit', source: 'half', depth: 13 },
]

const benefits = [
  { icon: Leaf, lines: ['100%', 'Natural'] },
  { icon: FlaskConical, lines: ['No', 'Preservatives'] },
  { icon: Droplet, lines: ['Rich in', 'Vitamins'] },
]

export default function Hero() {
  const hero = useRef(null)
  const reducedMotion = useReducedMotion()
  const buttonMotion = reducedMotion ? {} : { whileHover: { y: -2 }, whileTap: { scale: 0.98 } }

  useEffect(() => animateHero(hero.current), [])
  useHeroParallax(hero)

  return (
    <section ref={hero} id="hero" className="hero" aria-labelledby="hero-title">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow" data-hero-copy>NATURAL FRUIT JUICES</p>
          <h1 id="hero-title" data-hero-copy>Freshness{' '}<span>in Every Sip</span></h1>
          <p className="hero__description" data-hero-copy>
            Pure, natural and delicious fruit juices made from handpicked, sun-ripened fruits.
          </p>
          <div className="hero__actions" data-hero-copy>
            <MotionLink className="hero__primary" to="/products" {...buttonMotion}>
              Explore Flavours <span className="hero__arrow"><ArrowRight size={15} aria-hidden="true" /></span>
            </MotionLink>
          </div>
          <ul className="hero__benefits" aria-label="Juice benefits" data-hero-copy>
            {benefits.map(({ icon: Icon, lines }) => (
              <li key={lines[1]}>
                <Icon aria-hidden="true" />
                <span>{lines[0]}<br />{lines[1]}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="hero__scene">
          {layers.map(({ name, file, width, height, depth, alt }) => (
            <div className={`hero__layer hero__layer--${name}`} key={name} data-depth={depth}>
              <img
                src={`${import.meta.env.BASE_URL}images/${file}`}
                width={width}
                height={height}
                alt={alt ?? ''}
                decoding="async"
                fetchPriority={name === 'bottle' ? 'high' : undefined}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="hero__foreground" aria-hidden="true">
        {foreground.map(({ name, source, depth, ...asset }) => {
          const { file, width, height } = source ? layers.find((layer) => layer.name === source) : asset

          return (
            <div className={`hero__layer hero__layer--${name}`} key={name} data-depth={depth}>
              <img src={`${import.meta.env.BASE_URL}images/${file}`} width={width} height={height} alt="" />
            </div>
          )
        })}
      </div>
    </section>
  )
}
