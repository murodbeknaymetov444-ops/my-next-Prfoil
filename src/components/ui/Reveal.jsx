import { motion, useReducedMotion } from 'motion/react'

const EASE = [0.16, 1, 0.3, 1]
const VIEWPORT = { once: true, margin: '0px 0px -12% 0px' }

export function Reveal({ children, className, delay = 0, y = 26, duration = 0.85, as = 'div' }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.div

  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: reduce ? 0.3 : duration, delay: reduce ? 0 : delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/**
 * Splits a string into words and reveals each one from behind a mask.
 */
export function WordsReveal({ text, className, as = 'span', delay = 0, stagger = 0.045, duration = 0.9 }) {
  const reduce = useReducedMotion()
  const Tag = motion[as] || motion.span
  const words = String(text).split(' ')

  return (
    <Tag
      className={className ? `words ${className}` : 'words'}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      transition={{ staggerChildren: reduce ? 0 : stagger, delayChildren: reduce ? 0 : delay }}
    >
      {words.map((word, index) => (
        <span className="words__word" key={`${word}-${index}`}>
          <motion.span
            className="words__inner"
            variants={{
              hidden: reduce ? { opacity: 0 } : { y: '112%', opacity: 0 },
              show: reduce ? { opacity: 1 } : { y: '0%', opacity: 1 }
            }}
            transition={{ duration: reduce ? 0.3 : duration, ease: EASE }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

export function SectionHeading({ index, label, eyebrow, align = 'left', className = '' }) {
  return (
    <div className={`sec-head sec-head--${align} ${className}`}>
      <Reveal className="sec-head__line" y={14}>
        <span className="sec-head__index mono">{index}</span>
        <span className="sec-head__rule" aria-hidden="true" />
        <span className="sec-head__label mono">{label}</span>
        {eyebrow ? <span className="sec-head__eyebrow mono">{eyebrow}</span> : null}
      </Reveal>
    </div>
  )
}
