import { ArrowLeft, ArrowRight } from 'lucide-react'
import { motion, useTransform } from 'motion/react'
import { Link } from 'react-router'
import { flavours } from '../../data/flavours.js'
import { useJuiceCarousel } from '../../hooks/useJuiceCarousel.js'

const slots = [-3, -2, -1, 0, 1, 2, 3]

function productIndex(index) {
  return ((index % flavours.length) + flavours.length) % flavours.length
}

function CoverflowCard({ index, position, photos, offsetFromCenter }) {
  const offset = useTransform(position, (value) => index - value)
  const x = useTransform(offset, (value) => `calc(var(--coverflow-step) * ${value})`)
  const z = useTransform(offset, (value) => -Math.abs(value) * 120)
  const rotateY = useTransform(offset, (value) => Math.min(24, Math.max(-24, value * 9)))
  const scale = useTransform(offset, (value) => Math.max(0.76, 1 - Math.abs(value) * 0.065))
  const opacity = useTransform(offset, [-2.9, -2.45, 2.45, 2.9], [0, 1, 1, 0])
  const shade = useTransform(offset, (value) => Math.min(0.3, Math.abs(value) * 0.115))
  const product = productIndex(index)
  const photo = photos[product]?.src

  return (
    <motion.div
      className="juice-carousel__card"
      style={{ x, z, rotateY, scale, opacity, backgroundColor: flavours[product].colour }}
      data-product={flavours[product].id}
    >
      {photo && <img src={photo} alt="" width="1000" height="1250" draggable="false" />}
      <motion.div className="juice-carousel__shade" style={{ opacity: shade }} />
      {Math.abs(offsetFromCenter) < 3 && (
        <Link
          className="juice-carousel__card-link"
          to={`/products/${flavours[product].id}`}
          aria-label={`View ${flavours[product].name}`}
          tabIndex={offsetFromCenter === 0 ? 0 : -1}
          draggable={false}
        />
      )}
    </motion.div>
  )
}

export default function JuiceCoverflow({ photos }) {
  const { center, position, reducedMotion, dragging, move, stageEvents } = useJuiceCarousel()
  const selected = productIndex(center)
  const tap = reducedMotion ? undefined : { scale: 0.94 }

  return (
    <>
      <div
        className="juice-carousel__stage"
        tabIndex={0}
        role="group"
        aria-label="Use the left and right arrow keys to browse the collection"
        data-dragging={dragging}
        {...stageEvents}
      >
        <div className="juice-carousel__track">
          {slots.map((offset) => (
            <CoverflowCard key={center + offset} index={center + offset} position={position} photos={photos} offsetFromCenter={offset} />
          ))}
        </div>
      </div>

      <div className="juice-carousel__controls">
        <motion.button type="button" aria-label="Previous product" whileTap={tap} onClick={() => move(-1)}><ArrowLeft /></motion.button>
        <div className="juice-carousel__status" aria-live="polite" aria-atomic="true">
          <strong>{flavours[selected].name}</strong>
          <span>{selected + 1} of {flavours.length}</span>
        </div>
        <motion.button type="button" aria-label="Next product" whileTap={tap} onClick={() => move(1)}><ArrowRight /></motion.button>
      </div>
    </>
  )
}
