import { useEffect, useRef, useState } from 'react'
import { flavours } from '../../data/flavours.js'
import { publicImage } from '../../utils/publicImage.js'
import './JuiceCarousel.css'

async function preparePhoto({ id }) {
  const url = publicImage(`carousel/${id}.webp`)
  if (!url) return null

  const image = new Image()
  image.src = url
  try {
    await image.decode()
    return image
  } catch {
    return null
  }
}

export default function JuiceCarousel() {
  const section = useRef(null)
  const [showcase, setShowcase] = useState(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let active = true
    const prepare = async () => {
      try {
        const [{ default: Coverflow }, images] = await Promise.all([
          import('./JuiceCoverflow.jsx'),
          Promise.all(flavours.map(preparePhoto)),
        ])
        if (active) setShowcase({ Coverflow, images })
      } catch {
        if (active) setFailed(true)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      void prepare()
    }, { rootMargin: '120px 0px' })
    observer.observe(section.current)

    return () => {
      active = false
      observer.disconnect()
    }
  }, [])

  const Coverflow = showcase?.Coverflow

  return (
    <section ref={section} id="juice-carousel" className="juice-carousel" aria-label="Orange juice collection" aria-roledescription="carousel">
      {Coverflow ? (
        <Coverflow photos={showcase.images} />
      ) : (
        <>
          <div className="juice-carousel__stage juice-carousel__stage--pending" />
          <div className="juice-carousel__controls juice-carousel__controls--pending">
            <p role="status">{failed ? 'The drinks collection could not be loaded.' : 'Loading drinks…'}</p>
          </div>
        </>
      )}
    </section>
  )
}
