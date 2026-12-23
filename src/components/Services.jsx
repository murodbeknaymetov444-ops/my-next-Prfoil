import { useLang } from '../i18n/LanguageProvider'
import { Reveal, SectionHeading, WordsReveal } from './ui/Reveal'

export default function Services() {
  const { t } = useLang()

  return (
    <section id="services" className="section services">
      <div className="shell">
        <SectionHeading index={t.services.index} label={t.services.label} eyebrow={t.services.eyebrow} />

        <div className="services__head">
          <WordsReveal as="h2" className="services__heading" text={t.services.heading} />
          <Reveal className="services__lead" delay={0.12}>
            <p>{t.services.lead}</p>
          </Reveal>
        </div>

        <ul className="services__list">
          {t.services.items.map((item, index) => (
            <Reveal as="li" className="service" key={item.no} delay={0.05 * index} y={18}>
              <div className="service__inner" data-cursor="hover">
                <span className="service__no mono">{item.no}</span>
                <div className="service__main">
                  <h3 className="service__title">{item.title}</h3>
                  <p className="service__text">{item.text}</p>
                </div>
                <ul className="service__points mono">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <span className="service__arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
