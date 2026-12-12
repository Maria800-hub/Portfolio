import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2, Send } from 'lucide-react'
import site from '../config/site'
import { validateContact, validateField } from '../lib/validators'
import { sendContactMessage } from '../services/contact'
import Reveal from '../components/Reveal'
import TextReveal from '../components/TextReveal'
import SocialLinks from '../components/SocialLinks'
import { gmailCompose } from '../lib/mail'

const EMPTY = { name: '', email: '', message: '', website: '' } // `website` = honeypot

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [serverError, setServerError] = useState('')

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (touched[name]) setErrors((er) => ({ ...er, [name]: validateField(name, value) }))
  }

  const onBlur = (e) => {
    const { name, value } = e.target
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors((er) => ({ ...er, [name]: validateField(name, value) }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const found = validateContact(values)
    setErrors(found)
    setTouched({ name: true, email: true, message: true })

    const firstInvalid = ['name', 'email', 'message'].find((f) => found[f])
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus()
      return
    }

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (values.website) {
      setStatus('success')
      return
    }

    setStatus('sending')
    setServerError('')
    try {
      await sendContactMessage({ name: values.name.trim(), email: values.email.trim(), message: values.message.trim() })
      setStatus('success')
      setValues(EMPTY)
      setTouched({})
      setErrors({})
    } catch (err) {
      setServerError(err.message || 'Something went wrong. Please try again.')
      setStatus('error')
    }
  }

  const field = (name, label, props = {}) => {
    const error = touched[name] ? errors[name] : ''
    const Input = props.multiline ? 'textarea' : 'input'
    const { multiline, ...rest } = props
    return (
      <div className={`field${error ? ' has-error' : ''}`}>
        <label htmlFor={`contact-${name}`}>{label}</label>
        <div className="field__control">
          <Input
            id={`contact-${name}`}
            name={name}
            value={values[name]}
            onChange={onChange}
            onBlur={onBlur}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `contact-${name}-error` : undefined}
            aria-required="true"
            {...(multiline ? { rows: 5 } : {})}
            {...rest}
          />
          <span className="field__line" aria-hidden="true" />
        </div>
        <p id={`contact-${name}-error`} className="field__error" role="alert">
          {error}
        </p>
      </div>
    )
  }

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal as="p" className="eyebrow" y={14}>
          Contact
        </Reveal>
        <h2 id="contact-title" className="contact__heading">
          <TextReveal as="span" text={site.contact.heading} stagger={0.08} amount={0.4} />
        </h2>

        <div className="contact__grid">
          <Reveal className="contact__info" y={30}>
            <p className="contact__lead">{site.contact.lead}</p>
            <a className="contact__email" href={gmailCompose()} target="_blank" rel="noopener noreferrer">
              {site.email}
            </a>
            <p className="contact__location">{site.location}</p>
            <SocialLinks showLabels className="contact__socials" />
          </Reveal>

          <Reveal className="contact__panel" y={40} delay={0.1}>
            <AnimatePresence mode="wait" initial={false}>
              {status === 'success' ? (
                <motion.div
                  key="success"
                  className="contact__success"
                  role="status"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.span
                    className="contact__check"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 16, delay: 0.15 }}
                  >
                    <Check size={28} aria-hidden="true" />
                  </motion.span>
                  <h3>Message sent</h3>
                  <p>Thanks for reaching out. I&apos;ll get back to you as soon as I can.</p>
                  <button type="button" className="link-btn" onClick={() => setStatus('idle')}>
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  className="form"
                  onSubmit={onSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  aria-label="Contact form"
                >
                  {field('name', 'Name', { type: 'text', autoComplete: 'name', placeholder: 'Your name' })}
                  {field('email', 'Email', { type: 'email', autoComplete: 'email', placeholder: 'you@example.com' })}
                  {field('message', 'Message', { multiline: true, placeholder: 'Tell me about your project…' })}

                  {/* Honeypot — hidden from people and assistive tech */}
                  <div className="form__hp" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
                  </div>

                  {status === 'error' && (
                    <p className="form__error" role="alert">
                      {serverError}{' '}
                      <a
                        href={gmailCompose({ subject: `Portfolio message from ${values.name}`, body: `${values.message}\n\n— ${values.name} (${values.email})` })}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Send it from Gmail instead
                      </a>
                    </p>
                  )}

                  <div className="form__submit-wrap">
                    <button type="submit" className="btn btn--primary btn--lg" disabled={status === 'sending'}>
                      <span className="btn__label">{status === 'sending' ? 'Sending…' : 'Send Message'}</span>
                      <span className="btn__icon btn__icon--single" aria-hidden="true">
                        {status === 'sending' ? <Loader2 size={16} className="spin" /> : <Send size={16} />}
                      </span>
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
