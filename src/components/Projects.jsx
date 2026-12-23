import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import { useFinePointer } from '../lib/hooks'
import { Reveal, SectionHeading, WordsReveal } from './ui/Reveal'
import ProjectMock from './ProjectMock'

const TILT_SPRING = { stiffness: 180, damping: 22, mass: 0.4 }

function ProjectCard({ project, index, t }) {
  const reduce = useReducedMotion()
  const fine = useFinePointer()
  const canTilt = fine && !reduce
  const cardRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, TILT_SPRING)
  const springY = useSpring(rotateY, TILT_SPRING)

  const handleMove = (event) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    el.style.setProperty('--px', `${((px + 0.5) * 100).toFixed(2)}%`)
    el.style.setProperty('--py', `${((py + 0.5) * 100).toFixed(2)}%`)
    if (!canTilt || event.pointerType !== 'mouse') return
    rotateY.set(px * 9)
    rotateX.set(-py * 6)
  }

  const handleLeave = () => {
    setHovered(false)
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <article
      ref={cardRef}
      className={`project project--${project.id} ${index % 2 === 1 ? 'project--reverse' : ''} ${
        hovered ? 'is-hovered' : ''
      }`}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onPointerCancel={handleLeave}
    >
      <Reveal className="project__info" y={28}>
        <div className="project__meta mono">
          <span className="project__index">0{index + 1}</span>
          <span className="project__status">
            <i aria-hidden="true" />
            {t.projects.statusLabel}: {project.status}
          </span>
        </div>

        <h3 className="project__name">{project.name}</h3>
        <p className="project__type mono">{project.type}</p>
        <p className="project__desc">{project.description}</p>

        <ul className="project__highlights">
          {project.highlights.map((item) => (
            <li key={item}>
              <span className="project__bullet" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>

        <div className="project__tags" aria-label={t.projects.tagsLabel}>
          {project.tags.map((tag) => (
            <span className="tag mono" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </Reveal>

      <Reveal className="project__preview" y={28} delay={0.1}>
        <div className="project__stage" data-cursor="label" data-cursor-label={project.name}>
          <motion.div
            className="project__tilt"
            style={
              canTilt
                ? { rotateX: springX, rotateY: springY, transformPerspective: 1200 }
                : undefined
            }
          >
            <ProjectMock variant={project.id} />
          </motion.div>
          <span className="project__hint mono">{t.projects.interactiveHint}</span>
        </div>
      </Reveal>
    </article>
  )
}

export default function Projects() {
  const { t } = useLang()

  return (
    <section id="projects" className="section projects">
      <div className="shell">
        <SectionHeading index={t.projects.index} label={t.projects.label} eyebrow={t.projects.eyebrow} />

        <div className="projects__head">
          <WordsReveal as="h2" className="projects__heading" text={t.projects.heading} />
          <Reveal className="projects__lead" delay={0.12}>
            <p>{t.projects.lead}</p>
          </Reveal>
        </div>

        <div className="projects__list">
          {t.projects.items.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} t={t} />
          ))}
        </div>
      </div>
    </section>
  )
}
