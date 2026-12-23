import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import { LANGS } from '../i18n/translations'
import { useActiveSection, useLockScroll, useScrolled } from '../lib/hooks'

const EASE = [0.16, 1, 0.3, 1]
const LINKS = [
  { id: 'hero', key: 'home' },
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'services', key: 'services' },
  { id: 'contact', key: 'contact' }
]
const SECTION_IDS = LINKS.map((link) => link.id)

export function LangSwitch({ variant = 'desktop' }) {
  const { lang, setLang, t } = useLang()

  return (
    <div className="lang" role="group" aria-label={t.nav.langLabel}>
      {LANGS.map((item) => {
        const active = item.code === lang
        return (
          <button
            key={item.code}
            type="button"
            className={`lang__btn mono ${active ? 'is-active' : ''}`}
            onClick={() => setLang(item.code)}
            aria-pressed={active}
            data-cursor="hover"
          >
            {active ? (
              <motion.span
                layoutId={`lang-pill-${variant}`}
                className="lang__pill"
                transition={{ type: 'spring', stiffness: 420, damping: 34 }}
              />
            ) : null}
            <span className="lang__label">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

export default function Nav({ ready }) {
  const { t } = useLang()
  const active = useActiveSection(SECTION_IDS)
  const scrolled = useScrolled(32)
  const [open, setOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.4 })

  useLockScroll(open)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const onResize = () => {
      if (window.innerWidth > 1024) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  return (
    <>
      <motion.header
        className={`nav ${scrolled ? 'is-scrolled' : ''}`}
        initial={{ y: -30, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -30, opacity: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 0.15 }}
      >
        <motion.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />

        <div className="nav__inner shell">
          <a href="#hero" className="nav__logo" onClick={() => setOpen(false)} data-cursor="hover">
            <span className="nav__logo-mark">NAYMETOV</span>
            <span className="nav__logo-sub mono">/ {t.nav.logoNote}</span>
          </a>

          <nav className="nav__links" aria-label={t.nav.menu}>
            {LINKS.map((link, index) => {
              const isActive = active === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`nav__link mono ${isActive ? 'is-active' : ''}`}
                  aria-current={isActive ? 'true' : undefined}
                  data-cursor="hover"
                >
                  <span className="nav__link-index">0{index + 1}</span>
                  <span className="nav__link-label">{t.nav[link.key]}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-indicator"
                      className="nav__indicator"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                </a>
              )
            })}
          </nav>

          <div className="nav__right">
            <LangSwitch variant="desktop" />
            <button
              type="button"
              className={`nav__burger ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? t.a11y.menuClose : t.a11y.menuOpen}
              data-cursor="hover"
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="menu__inner shell">
              <p className="menu__label mono">{t.nav.menu}</p>

              <nav className="menu__nav">
                {LINKS.map((link, index) => (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    className={`menu__link ${active === link.id ? 'is-active' : ''}`}
                    onClick={() => setOpen(false)}
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 20, opacity: 0 }}
                    transition={{ delay: 0.05 * index + 0.06, duration: 0.6, ease: EASE }}
                  >
                    <span className="menu__link-index mono">0{index + 1}</span>
                    <span className="menu__link-text">{t.nav[link.key]}</span>
                  </motion.a>
                ))}
              </nav>

              <div className="menu__foot">
                <LangSwitch variant="mobile" />
                <a className="menu__tg mono" href="https://t.me/Mzwerc" target="_blank" rel="noopener noreferrer">
                  @Mzwerc
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  )
}
