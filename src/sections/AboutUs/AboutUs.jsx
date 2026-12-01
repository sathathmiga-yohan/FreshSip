import { useRef } from 'react'
import { Droplet, Heart, Leaf } from 'lucide-react'
import { useInView } from 'motion/react'
import { useScrollReveal } from '../../components/animations/useScrollReveal.js'
import { publicImage } from '../../utils/publicImage.js'
import './AboutUs.css'

const plaque = publicImage('brand/freshsip-about.webp')

const benefits = [
  { title: 'Natural First', copy: 'Fruit is always the focus.', Icon: Leaf },
  { title: 'Refreshingly Simple', copy: 'Bright flavour in every sip.', Icon: Droplet },
  { title: 'Made for Every Day', copy: 'A little refreshment for any moment.', Icon: Heart },
]

export default function AboutUs() {
  const section = useRef(null)
  const photoIsNear = useInView(section, { once: true, margin: '240px 0px' })
  useScrollReveal(section)

  return (
    <section ref={section} id="about-us" className="about-freshsip" aria-labelledby="about-us-title">
      <div className="about-freshsip__inner">
        <figure className="about-freshsip__photo" data-reveal>
          {photoIsNear && (
            <img
              src={plaque}
              alt="FreshSip stone plaque surrounded by fresh oranges and green leaves"
              width="1000"
              height="1250"
              loading="lazy"
              fetchPriority="low"
              decoding="async"
            />
          )}
        </figure>
        <div className="about-freshsip__content">
          <p className="about-freshsip__eyebrow" data-reveal>About FreshSip</p>
          <h2 id="about-us-title" className="about-freshsip__title" data-reveal>
            More Than Juice,<br />
            <span>A Daily Refresh.</span>
          </h2>
          <p className="home-copy about-freshsip__description" data-reveal>
            FreshSip brings bright fruit flavour to the everyday. Pour a glass with lunch,
            share one with friends, or savour a quiet moment of your own.
          </p>
          <ul id="ingredients" className="about-freshsip__benefits" aria-label="The FreshSip approach">
            {benefits.map(({ title, copy, Icon }) => (
              <li key={title} data-reveal>
                <span className="about-freshsip__icon" aria-hidden="true">
                  <Icon size={27} strokeWidth={1.75} />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{copy}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
