import { useEffect, useRef, useState } from 'react'
import { animate, useMotionValue, useMotionValueEvent, useReducedMotion } from 'motion/react'

export function useJuiceCarousel() {
  const position = useMotionValue(0)
  const reducedMotion = useReducedMotion()
  const animation = useRef(null)
  const target = useRef(0)
  const gesture = useRef(null)
  const suppressClick = useRef(false)
  const [center, setCenter] = useState(0)
  const [dragging, setDragging] = useState(false)

  useMotionValueEvent(position, 'change', (value) => {
    const index = Math.round(value)
    setCenter((previous) => previous === index ? previous : index)
  })
  useEffect(() => () => animation.current?.stop(), [])

  function snap(index) {
    target.current = index
    animation.current?.stop()

    if (reducedMotion) {
      position.jump(index)
      return
    }

    animation.current = animate(position, index, {
      type: 'spring',
      stiffness: 215,
      damping: 30,
      mass: 0.85,
      velocity: 0,
      restDelta: 0.001,
    })
  }

  function move(direction) {
    snap(target.current + direction)
  }

  function onPointerDown(event) {
    if (!event.isPrimary || event.button !== 0) return

    suppressClick.current = false
    gesture.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      lastX: event.clientX,
      time: event.timeStamp,
      velocity: 0,
      pixelsPerCard: Math.min(224, Math.max(95, event.currentTarget.clientWidth * 0.19)),
      moved: false,
    }
  }

  function onPointerMove(event) {
    const drag = gesture.current
    if (!drag || drag.id !== event.pointerId) return
    const dx = event.clientX - drag.x

    if (!drag.moved) {
      if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(event.clientY - drag.y)) return
      animation.current?.stop()
      drag.start = position.get()
      drag.moved = true
      suppressClick.current = true
      event.currentTarget.setPointerCapture(event.pointerId)
      setDragging(true)
    }

    const elapsed = Math.max(8, event.timeStamp - drag.time)
    const velocity = (drag.lastX - event.clientX) / (drag.pixelsPerCard * elapsed)
    drag.velocity = drag.velocity * 0.5 + velocity * 0.5
    drag.lastX = event.clientX
    drag.time = event.timeStamp

    if (!reducedMotion) position.set(drag.start - dx / drag.pixelsPerCard)
  }

  function endDrag(event) {
    if (event.type === 'lostpointercapture' && event.target !== event.currentTarget) return
    const drag = gesture.current
    if (!drag || drag.id !== event.pointerId) return
    gesture.current = null
    if (!drag.moved) return

    setDragging(false)
    const released = event.type === 'pointerup'
    if (reducedMotion) {
      if (released) move(drag.lastX < drag.x ? 1 : -1)
      return
    }

    const momentum = released && event.timeStamp - drag.time < 100
      ? Math.min(0.85, Math.max(-0.85, drag.velocity * 145))
      : 0
    snap(Math.round(position.get() + momentum))
  }

  function onClickCapture(event) {
    if (suppressClick.current && event.detail > 0) {
      event.preventDefault()
      event.stopPropagation()
    }
  }

  function onKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return {
    center, position, reducedMotion, dragging, move,
    stageEvents: {
      onPointerDown, onPointerMove, onPointerUp: endDrag, onPointerCancel: endDrag,
      onLostPointerCapture: endDrag, onClickCapture, onKeyDown,
    },
  }
}
