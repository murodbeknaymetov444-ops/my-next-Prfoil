import { useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { useLang } from '../i18n/LanguageProvider'
import { Reveal, SectionHeading, WordsReveal } from './ui/Reveal'
import Magnetic from './ui/Magnetic'

const EASE = [0.16, 1, 0.3, 1]
const PHONE_DISPLAY = '+998 94 388 61 21'
const PHONE_HREF = 'tel:+998943886121'
const TELEGRAM_HREF = 'https://t.me/Mzwerc'

const EMPTY_VALUES = { name: '', contact: '', typeIndex: '0', message: '' }
const FIELD_ORDER = ['name', 'contact', 'message']

function isValidContact(value) {
  const telegram = /^@[A-Za-z][A-Za-z0-9_]{4,31}$/.test(value)
  const digits = value.replace(/[\s()-]/g, '')
  const phone = /^\+?\d{7,15}$/.test(digits)
  return telegram || phone
}

function fallbackCopy(text) {
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.top = '-1000px'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const ok = document.execCommand('copy')
    document.body.removeChild(area)
    return ok
  } catch {
    return false
  }
}

export default function Contact() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const [values, setValues] = useState(EMPTY_VALUES)
  const [errors, setErrors] = useState({})
  const [prepared, setPrepared] = useState(null)
  const [copyState, setCopyState] = useState('idle')

  const refs = {
    name: useRef(null),
    contact: useRef(null),
    message: useRef(null)
  }

  const preparedText = useMemo(() => {
    if (!prepared) return ''
    const { greeting, name, contact, type, message } = t.contact.template
    const typeLabel = t.contact.form.projectTypes[prepared.typeIndex] || prepared.typeIndex
    return [
      greeting,
      '',
      `${name}: ${prepared.name}`,
      `${contact}: ${prepared.contact}`,
      `${type}: ${typeLabel}`,
      '',
      `${message}:`,
      prepared.message
    ].join('\n')
  }, [prepared, t])

  const telegramUrl = useMemo(() => {
    if (!prepared) return TELEGRAM_HREF
    return `${TELEGRAM_HREF}?text=${encodeURIComponent(preparedText)}`
  }, [prepared, preparedText])

  const updateField = (key, value) => {
    setValues((prev) => ({ ...prev, [key]: value }))
    setErrors((prev) => {
      if (!prev[key]) return prev
      const next = { ...prev }
      delete next[key]
      return next
    })
  }

  const validate = () => {
    const messages = t.contact.form.errors
    const next = {}
    const name = values.name.trim()
    const contact = values.contact.trim()
    const message = values.message.trim()

    if (!name) next.name = messages.name
    if (!contact) next.contact = messages.contact
    else if (!isValidContact(contact)) next.contact = messages.contactInvalid
    if (!message) next.message = messages.message
    else if (message.length < 10) next.message = messages.messageShort

    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const next = validate()
    setErrors(next)
    const firstInvalid = FIELD_ORDER.find((key) => next[key])
    if (firstInvalid) {
      refs[firstInvalid].current?.focus()
      return
    }
    setPrepared({
      name: values.name.trim(),
      contact: values.contact.trim(),
      typeIndex: Number(values.typeIndex),
      message: values.message.trim()
    })
    setCopyState('idle')
  }

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(preparedText)
        setCopyState('copied')
      } else {
        setCopyState(fallbackCopy(preparedText) ? 'copied' : 'error')
      }
    } catch {
      setCopyState(fallbackCopy(preparedText) ? 'copied' : 'error')
    }
  }

  const resetForm = () => {
    setPrepared(null)
    setCopyState('idle')
  }

  const motionProps = reduce
    ? {}
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.5, ease: EASE } }

  return (
    <section id="contact" className="section contact">
      <div className="shell">
        <SectionHeading index={t.contact.index} label={t.contact.label} eyebrow={t.contact.eyebrow} />

        <div className="contact__grid">
          <div className="contact__aside">
            <WordsReveal as="h2" className="contact__heading" text={t.contact.heading} />
            <Reveal delay={0.1}>
              <p className="contact__lead">{t.contact.lead}</p>
            </Reveal>

            <Reveal delay={0.16}>
              <span className="mono contact__label">{t.contact.directLabel}</span>
            </Reveal>

            <div className="contact__channels">
              <Reveal delay={0.18} y={16}>
                <a
                  className="channel"
                  href={PHONE_HREF}
                  data-cursor="hover"
                  aria-label={`${t.contact.phoneLabel}: ${PHONE_DISPLAY}`}
                >
                  <span className="channel__label mono">{t.contact.phoneLabel}</span>
                  <span className="channel__value">
                    {PHONE_DISPLAY}
                    <span className="channel__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.24} y={16}>
                <a
                  className="channel"
                  href={TELEGRAM_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="hover"
                >
                  <span className="channel__label mono">{t.contact.telegramLabel}</span>
                  <span className="channel__value">
                    @Mzwerc
                    <span className="channel__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.3} y={16}>
                <div className="channel channel--static">
                  <span className="channel__label mono">{t.contact.locationLabel}</span>
                  <span className="channel__value">{t.contact.locationValue}</span>
                </div>
              </Reveal>
            </div>

            <Reveal delay={0.34}>
              <p className="contact__note mono">{t.contact.responseNote}</p>
            </Reveal>
          </div>

          <Reveal className="contact__panel" delay={0.12} y={28}>
            {prepared ? (
              <motion.div className="form-result" {...motionProps}>
                <div className="form-result__head">
                  <span className="mono form-result__badge">{t.contact.result.heading}</span>
                  <h3 className="form-result__title">{t.contact.result.heading}</h3>
                </div>

                <pre className="form-result__text mono">{preparedText}</pre>

                <p className="form-result__note">{t.contact.result.note}</p>

                <div className="form-result__actions">
                  <Magnetic className="magnetic--btn" strength={0.18}>
                    <a
                      className="btn btn--solid"
                      href={telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="hover"
                    >
                      <span>{t.contact.result.openTelegram}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  </Magnetic>

                  <button type="button" className="btn btn--ghost" onClick={handleCopy} data-cursor="hover">
                    {copyState === 'copied' ? t.contact.result.copied : t.contact.result.copy}
                  </button>

                  <button type="button" className="btn btn--text mono" onClick={resetForm} data-cursor="hover">
                    {t.contact.result.edit}
                  </button>
                </div>

                {copyState === 'error' ? (
                  <p className="form-result__error mono" role="alert">
                    {t.contact.result.copyError}
                  </p>
                ) : null}
              </motion.div>
            ) : (
              <form className="form" onSubmit={handleSubmit} noValidate>
                <p className="form__legend mono">{t.contact.form.legend}</p>

                <div className="field">
                  <label className="field__label mono" htmlFor="contact-name">
                    {t.contact.form.name}
                  </label>
                  <input
                    ref={refs.name}
                    id="contact-name"
                    className={`field__input ${errors.name ? 'has-error' : ''}`}
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={values.name}
                    placeholder={t.contact.form.namePlaceholder}
                    onChange={(event) => updateField('name', event.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                  />
                  {errors.name ? (
                    <p className="field__error mono" id="error-name" role="alert">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div className="form__row">
                  <div className="field">
                    <label className="field__label mono" htmlFor="contact-handle">
                      {t.contact.form.contact}
                    </label>
                    <input
                      ref={refs.contact}
                      id="contact-handle"
                      className={`field__input ${errors.contact ? 'has-error' : ''}`}
                      type="text"
                      name="contact"
                      value={values.contact}
                      placeholder={t.contact.form.contactPlaceholder}
                      onChange={(event) => updateField('contact', event.target.value)}
                      aria-invalid={Boolean(errors.contact)}
                      aria-describedby={errors.contact ? 'error-contact' : undefined}
                    />
                    {errors.contact ? (
                      <p className="field__error mono" id="error-contact" role="alert">
                        {errors.contact}
                      </p>
                    ) : null}
                  </div>

                  <div className="field">
                    <label className="field__label mono" htmlFor="contact-type">
                      {t.contact.form.projectType}
                    </label>
                    <div className="field__select-wrap">
                      <select
                        id="contact-type"
                        className="field__input field__select"
                        name="projectType"
                        value={values.typeIndex}
                        onChange={(event) => updateField('typeIndex', event.target.value)}
                      >
                        {t.contact.form.projectTypes.map((type, index) => (
                          <option key={type} value={String(index)}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <span className="field__select-icon" aria-hidden="true">
                        ▾
                      </span>
                    </div>
                  </div>
                </div>

                <div className="field">
                  <label className="field__label mono" htmlFor="contact-message">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    ref={refs.message}
                    id="contact-message"
                    className={`field__input field__textarea ${errors.message ? 'has-error' : ''}`}
                    name="message"
                    rows={5}
                    value={values.message}
                    placeholder={t.contact.form.messagePlaceholder}
                    onChange={(event) => updateField('message', event.target.value)}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                  />
                  {errors.message ? (
                    <p className="field__error mono" id="error-message" role="alert">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div className="form__footer">
                  <Magnetic className="magnetic--btn" strength={0.18}>
                    <button type="submit" className="btn btn--solid btn--wide" data-cursor="hover">
                      <span>{t.contact.form.submit}</span>
                      <span aria-hidden="true">→</span>
                    </button>
                  </Magnetic>
                  <p className="form__privacy mono">{t.contact.form.privacy}</p>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
