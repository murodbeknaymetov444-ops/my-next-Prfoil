import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import { Reveal, SectionHeading, WordsReveal } from './ui/Reveal'
import SkillVisual from './SkillVisuals'

const EASE = [0.16, 1, 0.3, 1]

export default function Skills() {
  const { t } = useLang()
  const [active, setActive] = useState(() => t.skills.items[0].id)

  return (
    <section id="skills" className="section skills">
      <div className="shell">
        <SectionHeading index={t.skills.index} label={t.skills.label} eyebrow={t.skills.eyebrow} />

        <div className="skills__head">
          <WordsReveal as="h2" className="skills__heading" text={t.skills.heading} />
          <Reveal className="skills__lead" delay={0.12}>
            <p>{t.skills.lead}</p>
            <span className="skills__hint mono">{t.skills.hint}</span>
          </Reveal>
        </div>

        <div className="skills__list">
          {t.skills.items.map((item, index) => {
            const open = active === item.id
            return (
              <Reveal className={`skill ${open ? 'is-open' : ''}`} key={item.id} delay={0.04 * index} y={18}>
                <button
                  type="button"
                  className="skill__row"
                  onClick={() => setActive(open ? null : item.id)}
                  aria-expanded={open}
                  aria-controls={`skill-panel-${item.id}`}
                  data-cursor="hover"
                >
                  <span className="skill__index mono">0{index + 1}</span>
                  <span className="skill__name">{item.name}</span>
                  <span className="skill__category mono">{item.category}</span>
                  <span className="skill__icon" aria-hidden="true">
                    <span />
                    <span />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {open ? (
                    <motion.div
                      key={item.id}
                      id={`skill-panel-${item.id}`}
                      className="skill__panel"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.55, ease: EASE }}
                    >
                      <div className="skill__panel-inner">
                        <p className="skill__text">{item.text}</p>
                        <SkillVisual id={item.id} />
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
