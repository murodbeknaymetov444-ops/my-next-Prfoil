import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import Magnetic from './ui/Magnetic'

const EASE = [0.16, 1, 0.3, 1]
const LETTERS = 'NAYMETOV'.split('')
const STACK = ['HTML5', 'CSS3', 'JS', 'React', 'Git', 'Vite']

function Orbit() {
  return (
    <svg className="orbit" viewBox="0 0 400 400" aria-hidden="true" focusable="false">
      <circle className="orbit__ring orbit__ring--a" cx="200" cy="200" r="170" />
      <circle className="orbit__ring orbit__ring--b" cx="200" cy="200" r="124" />
      <circle className="orbit__ring orbit__ring--c" cx="200" cy="200" r="78" />
      <line className="orbit__axis" x1="200" y1="0" x2="200" y2="400" />
      <line className="orbit__axis" x1="0" y1="200" x2="400" y2="200" />
      <circle className="orbit__core" cx="200" cy="200" r="4.5" />
      <g className="orbit__sat">
        <circle cx="200" cy="30" r="3.5" />
      </g>
    </svg>
  )
}

export default function Hero({ ready }) {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] })
  const orbitY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '34%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '16%'])
  const fade = useTransform(scrollYProgress, [0, 0.85], [1, reduce ? 1 : 0.15])

  const show = ready ? 'show' : 'hidden'

  return (
    <section className="hero" id="hero" ref={sectionRef}>
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <motion.div className="hero__orbit-wrap" style={{ y: orbitY }}>
          <Orbit />
        </motion.div>
      </div>

      <motion.div className="shell hero__inner" style={{ y: contentY, opacity: fade }}>
        <div className="hero__top">
          <motion.span
            className="pill mono"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
          >
            <span className="pill__dot" aria-hidden="true" />
            {t.hero.availability}
          </motion.span>

          <motion.span
            className="hero__badge mono"
            initial={{ opacity: 0, y: 12 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.3 }}
          >
            {t.hero.badge} — {new Date().getFullYear()}
          </motion.span>
        </div>

        <motion.h1
          className="hero__title"
          aria-label="NAYMETOV"
          initial="hidden"
          animate={show}
          variants={{ hidden: {}, show: { transition: { staggerChildren: reduce ? 0 : 0.06, delayChildren: 0.15 } } }}
        >
          <span className="hero__title-sr">NAYMETOV</span>
          {LETTERS.map((letter, index) => (
            <span className="hero__mask" key={`${letter}-${index}`} aria-hidden="true">
              <motion.span
                className="hero__letter"
                variants={{
                  hidden: reduce ? { opacity: 0 } : { y: '112%', opacity: 0 },
                  show: reduce ? { opacity: 1 } : { y: '0%', opacity: 1 }
                }}
                transition={{ duration: reduce ? 0.3 : 1.05, ease: EASE }}
              >
                <span className="hero__glyph">{letter}</span>
              </motion.span>
            </span>
          ))}
          <motion.span
            className="hero__reg"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            ®
          </motion.span>
        </motion.h1>

        <motion.div
          className="hero__meta-row"
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.55 }}
        >
          <div className="hero__meta-cell">
            <span className="mono hero__meta-label">{t.hero.locationLabel}</span>
            <span className="hero__meta-value">{t.hero.location}</span>
          </div>
          <div className="hero__meta-cell">
            <span className="mono hero__meta-label">{t.hero.statusLabel}</span>
            <span className="hero__meta-value">{t.hero.statusValue}</span>
          </div>
          <div className="hero__meta-cell">
            <span className="mono hero__meta-label">{t.hero.focusLabel}</span>
            <span className="hero__meta-value">{t.hero.focusValue}</span>
          </div>
        </motion.div>

        <div className="hero__bottom">
          <motion.div
            className="hero__role"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.62 }}
          >
            <span className="hero__role-mark" aria-hidden="true">
              ✦
            </span>
            <span className="hero__role-text">{t.hero.role}</span>
          </motion.div>

          <motion.p
            className="hero__intro"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            {t.hero.intro}
          </motion.p>

          <motion.div
            className="hero__cta"
            initial={{ opacity: 0, y: 18 }}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.78 }}
          >
            <Magnetic className="magnetic--btn">
              <a href="#projects" className="btn btn--solid" data-cursor="hover">
                <span>{t.hero.primary}</span>
                <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false">
                  <path d="M4 10h12M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
              </a>
            </Magnetic>
            <Magnetic className="magnetic--btn">
              <a href="#contact" className="btn btn--ghost" data-cursor="hover">
                <span>{t.hero.secondary}</span>
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="hero__foot"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.9, delay: 1 }}
        >
          <div className="hero__stack mono">
            <span className="hero__stack-label">{t.hero.stackLabel}</span>
            <ul className="hero__stack-list">
              {STACK.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <a href="#about" className="hero__scroll mono" data-cursor="hover">
            <span>{t.hero.scroll}</span>
            <span className="hero__scroll-line" aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
