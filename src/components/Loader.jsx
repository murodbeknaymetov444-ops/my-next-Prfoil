import { useEffect, useRef } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const LETTERS = 'NAYMETOV'.split('')
const EASE = [0.16, 1, 0.3, 1]

export default function Loader({ t, onDone }) {
  const reduce = useReducedMotion()
  const numberRef = useRef(null)
  const barRef = useRef(null)

  useEffect(() => {
    const numberEl = numberRef.current
    const barEl = barRef.current
    const duration = reduce ? 260 : 1350
    let frame = 0
    let timer = 0
    const start = performance.now()

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      if (numberEl) numberEl.textContent = String(Math.round(eased * 100)).padStart(3, '0')
      if (barEl) barEl.style.transform = `scaleX(${eased.toFixed(4)})`
      if (p < 1) {
        frame = requestAnimationFrame(tick)
      } else {
        timer = window.setTimeout(onDone, reduce ? 80 : 240)
      }
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(timer)
    }
  }, [onDone, reduce])

  return (
    <motion.div
      className="loader"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: reduce ? 0.3 : 0.9, ease: [0.76, 0, 0.24, 1] } }}
      aria-hidden="true"
    >
      <div className="loader__inner shell">
        <div className="loader__brand">
          {LETTERS.map((letter, index) => (
            <span className="loader__mask" key={`${letter}-${index}`}>
              <motion.span
                className="loader__letter"
                initial={reduce ? { opacity: 0 } : { y: '110%' }}
                animate={reduce ? { opacity: 1 } : { y: '0%' }}
                transition={{ duration: reduce ? 0.2 : 0.75, delay: reduce ? 0 : 0.04 * index, ease: EASE }}
              >
                {letter}
              </motion.span>
            </span>
          ))}
        </div>

        <div className="loader__track">
          <span className="loader__bar" ref={barRef} />
        </div>

        <div className="loader__meta mono">
          <span>
            {t.loader.label} — {t.loader.status}
          </span>
          <span ref={numberRef}>000</span>
        </div>
      </div>
    </motion.div>
  )
}
