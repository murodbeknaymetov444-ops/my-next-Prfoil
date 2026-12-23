import { useCallback, useState } from 'react'
import { AnimatePresence } from 'motion/react'
import { useLang } from './i18n/LanguageProvider'
import { useLockScroll } from './lib/hooks'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Cursor from './components/Cursor'
import Spotlight from './components/Spotlight'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const { t } = useLang()
  const [loading, setLoading] = useState(true)
  const finishLoading = useCallback(() => setLoading(false), [])
  useLockScroll(loading)

  return (
    <>
      <a className="skip-link" href="#main">
        {t.a11y.skip}
      </a>

      <Spotlight />
      <div className="grain" aria-hidden="true" />
      <Cursor />

      <AnimatePresence>{loading ? <Loader key="loader" t={t} onDone={finishLoading} /> : null}</AnimatePresence>

      <Nav ready={!loading} />

      <main id="main" tabIndex={-1}>
        <Hero ready={!loading} />
        <Ticker items={t.ticker.items} />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
