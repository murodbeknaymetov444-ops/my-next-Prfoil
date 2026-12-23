import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'
import { useFinePointer } from '../lib/hooks'

export default function Spotlight() {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const enabled = fine && !reduce

  useEffect(() => {
    if (!enabled) return undefined
    const el = ref.current
    if (!el) return undefined

    let frame = 0
    let nextX = window.innerWidth / 2
    let nextY = window.innerHeight * 0.3

    const apply = () => {
      frame = 0
      el.style.setProperty('--mx', `${nextX}px`)
      el.style.setProperty('--my', `${nextY}px`)
      el.style.opacity = '1'
    }

    const onMove = (event) => {
      nextX = event.clientX
      nextY = event.clientY
      if (!frame) frame = requestAnimationFrame(apply)
    }

    apply()
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [enabled])

  if (!enabled) return null

  return <div className="spotlight" ref={ref} aria-hidden="true" />
}
