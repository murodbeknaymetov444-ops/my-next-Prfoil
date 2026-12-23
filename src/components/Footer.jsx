import { useLang } from '../i18n/LanguageProvider'
import { Reveal } from './ui/Reveal'

const LINKS = [
  { id: 'about', key: 'about' },
  { id: 'skills', key: 'skills' },
  { id: 'projects', key: 'projects' },
  { id: 'services', key: 'services' },
  { id: 'contact', key: 'contact' }
]

export default function Footer() {
  const { t } = useLang()
  const year = new Date().getFullYear()

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__top">
          <div className="footer__cols">
            <Reveal className="footer__col" y={18}>
              <span className="footer__col-label mono">{t.footer.sections}</span>
              <nav className="footer__links" aria-label={t.footer.sections}>
                {LINKS.map((link) => (
                  <a key={link.id} href={`#${link.id}`} className="footer__link" data-cursor="hover">
                    {t.nav[link.key]}
                  </a>
                ))}
              </nav>
            </Reveal>

            <Reveal className="footer__col" delay={0.08} y={18}>
              <span className="footer__col-label mono">{t.footer.contact}</span>
              <div className="footer__links">
                <a className="footer__link" href="tel:+998943886121" data-cursor="hover">
                  +998 94 388 61 21
                </a>
                <a
                  className="footer__link"
                  href="https://t.me/Mzwerc"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                >
                  @Mzwerc
                </a>
                <span className="footer__link footer__link--muted">{t.hero.location}</span>
              </div>
            </Reveal>

            <Reveal className="footer__col footer__col--action" delay={0.16} y={18}>
              <button type="button" className="footer__top-btn" onClick={toTop} data-cursor="hover">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" strokeWidth="1.2" />
                </svg>
                <span className="mono">{t.footer.toTop}</span>
              </button>
            </Reveal>
          </div>
        </div>

        <div className="footer__wordmark" aria-hidden="true">
          NAYMETOV
        </div>

        <div className="footer__bottom mono">
          <span>
            © {year} NAYMETOV — {t.footer.rights}
          </span>
          <span>{t.footer.built}</span>
        </div>
      </div>
    </footer>
  )
}
