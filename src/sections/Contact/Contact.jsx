import { useRef, useState } from 'react'
import { ArrowRight, Handshake, Mail } from 'lucide-react'
import { useScrollReveal } from '../../components/animations/useScrollReveal.js'
import './Contact.css'

export default function Contact() {
  const section = useRef(null)
  const [status, setStatus] = useState('')
  useScrollReveal(section)

  function handleInput(event) {
    const field = event.target
    field.setCustomValidity(field.value && !field.value.trim() ? 'Please enter more than spaces.' : '')
    setStatus('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setStatus('Message delivery is not connected. Your message was not sent.')
  }

  return (
    <section ref={section} id="contact" className="fresh-contact" aria-labelledby="contact-title">
      <div className="fresh-contact__inner">
        <div className="fresh-contact__intro">
          <p className="fresh-contact__eyebrow" data-reveal>Get in touch</p>
          <h2 id="contact-title" data-reveal>Let&apos;s Talk Fresh.</h2>
          <p className="fresh-contact__lede" data-reveal>We&apos;d love to hear from you.</p>
          <dl className="fresh-contact__topics">
            <div data-reveal>
              <dt><Mail size={19} aria-hidden="true" /> General enquiries</dt>
              <dd>Questions about our drinks or feedback on a flavour? Tell us what&apos;s on your mind.</dd>
            </div>
            <div data-reveal>
              <dt><Handshake size={19} aria-hidden="true" /> Business partnerships</dt>
              <dd>Interested in stocking FreshSip or working together? Include a little about your business and what you have in mind.</dd>
            </div>
          </dl>
        </div>
        <form className="fresh-contact__form" aria-describedby="contact-delivery" onSubmit={handleSubmit} onInput={handleInput} data-reveal>
          <div className="fresh-contact__fields">
            <div>
              <label htmlFor="contact-name">Full name</label>
              <input id="contact-name" name="name" autoComplete="name" required />
            </div>
            <div>
              <label htmlFor="contact-email">Email address</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="fresh-contact__wide">
              <label htmlFor="contact-subject">Subject</label>
              <input id="contact-subject" name="subject" required />
            </div>
            <div className="fresh-contact__wide">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={4} required />
            </div>
          </div>
          <p className="fresh-contact__note" id="contact-delivery">Online message delivery is not connected.</p>
          <button type="submit">Send Message <ArrowRight size={18} aria-hidden="true" /></button>
          <p className="fresh-contact__status" role="status">{status}</p>
        </form>
      </div>
    </section>
  )
}
