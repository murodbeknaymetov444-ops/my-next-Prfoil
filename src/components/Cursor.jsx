import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useFinePointer } from '../lib/hooks'

const RING_SPRING = { stiffness: 280, damping: 26, mass: 0.5 }
const DOT_SPRING = { stiffness: 700, damping: 42, mass: 0.3 }

export default function Cursor() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(false)
  const [hover, setHover] = useState(null)

  const x = useMotionValue(-200)
  const y = useMotionValue(-200)
  const ringX = useSpring(x, RING_SPRING)
  const ringY = useSpring(y, RING_SPRING)
  const dotX = useSpring(x, DOT_SPRING)
  const dotY = useSpring(y, DOT_SPRING)

  useEffect(() => {
    if (!fine || reduce) return undefined
    const root = document.documentElement
    root.classList.add('has-cursor')

    const onMove = (event) => {
      x.set(event.clientX)
      y.set(event.clientY)
      setVisible(true)
    }

    const onOver = (event) => {
      const target = event.target instanceof Element ? event.target.closest('[data-cursor]') : null
      if (!target) return setHover(null)
      const label = target.getAttribute('data-cursor-label') || ''
      setHover({ mode: target.getAttribute('data-cursor') || 'hover', label })
    }

    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('pointerover', onOver, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerover', onOver)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null

  const scale = hover ? (hover.label ? 2.9 : 1.8) : 1
  const visibleRing = visible

  return (
    <div className="cursor" aria-hidden="true">
      <motion.div
        className="cursor__ring"
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: visibleRing ? scale : 0.4,
          opacity: visibleRing ? 1 : 0,
          borderColor: hover ? 'rgba(245,245,245,0.85)' : 'rgba(245,245,245,0.4)',
          backgroundColor: hover ? 'rgba(245,245,245,0.06)' : 'rgba(245,245,245,0)'
        }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.div
        className="cursor__dot"
        style={{ x: dotX, y: dotY }}
        animate={{ opacity: visibleRing && !hover ? 1 : 0, scale: hover ? 0.4 : 1 }}
        transition={{ duration: 0.2 }}
      />
      {hover?.label ? (
        <motion.div
          className="cursor__label mono"
          style={{ x: ringX, y: ringY }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {hover.label}
        </motion.div>
      ) : null}
    </div>
  )
}
