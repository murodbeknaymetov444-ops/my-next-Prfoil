import { useEffect, useRef } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import { Reveal, SectionHeading, WordsReveal } from './ui/Reveal'

function StatValue({ value }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-15%' })
  const reduce = useReducedMotion()
  const numeric = Number.parseInt(value, 10)

  useEffect(() => {
    if (!inView || Number.isNaN(numeric)) return undefined
    const el = ref.current
    if (!el) return undefined
    if (reduce) {
      el.textContent = value
      return undefined
    }
    const controls = animate(0, numeric, {
      duration: 1.5,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        el.textContent = String(Math.round(latest)).padStart(2, '0')
      }
    })
    return () => controls.stop()
  }, [inView, numeric, reduce, value])

  return (
    <span className="stat__value" ref={ref}>
      {Number.isNaN(numeric) ? value : '00'}
    </span>
  )
}

export default function About() {
  const { t } = useLang()

  return (
    <section id="about" className="section about">
      <div className="shell">
        <SectionHeading index={t.about.index} label={t.about.label} eyebrow={t.about.eyebrow} />

        <div className="about__lead-row">
          <WordsReveal as="h2" className="about__heading" text={t.about.heading} />
          <Reveal className="about__lead" delay={0.14}>
            <p>{t.about.lead}</p>
          </Reveal>
        </div>

        <div className="about__grid">
          <div className="about__body">
            {t.about.body.map((paragraph, index) => (
              <Reveal as="p" className="about__para" key={index} delay={0.07 * index} y={20}>
                {paragraph}
              </Reveal>
            ))}
          </div>

          <div className="about__principles">
            <Reveal y={14}>
              <span className="mono about__principles-label">{t.about.principlesLabel}</span>
            </Reveal>
            <ul className="principles">
              {t.about.principles.map((item, index) => (
                <Reveal as="li" className="principle" key={item.no} delay={0.06 * index} y={18}>
                  <span className="principle__no mono">{item.no}</span>
                  <div className="principle__content">
                    <h3 className="principle__title">{item.title}</h3>
                    <p className="principle__text">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </ul>
          </div>
        </div>

        <div className="stats">
          {t.about.stats.map((stat, index) => (
            <Reveal className="stat" key={stat.label} delay={0.07 * index} y={20}>
              <StatValue value={stat.value} />
              <span className="stat__label mono">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
