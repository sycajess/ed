import { useEffect, useState, type FormEvent } from 'react'
import { Contact } from '../components/Contact'
import { Reveal } from '../components/Reveal'
import { useContent } from '../content/ContentProvider'

const greetings = ['hello!', '你好!', 'もしもし!', 'hola!', 'aloha!', 'bonjour!', 'ciao!']

export function ContactPage() {
  const { content } = useContent()
  const { contactInfo } = content
  const [sent, setSent] = useState(false)
  const [index, setIndex] = useState(0)
  const [animating, setAnimating] = useState(false)

  useEffect(() => {
    const id = window.setInterval(() => {
      setAnimating(true)
      window.setTimeout(() => {
        setIndex((i) => (i + 1) % greetings.length)
        setAnimating(false)
      }, 350)
    }, 2200)

    return () => window.clearInterval(id)
  }, [])

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const topic = String(data.get('topic') || '').trim()
    const message = String(data.get('message') || '').trim()

    const text = [
      `Hi Ekow, I'd like to get in touch.`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      ``,
      message,
    ].join('\n')

    const url = `${contactInfo.whatsapp}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
  }

  return (
    <>
      <section className="contact-page section-pad">
        <div className="contact-page__grid">
          <Reveal>
            <div className="contact-page__copy">
              <h1>
                Don&apos;t be shy. Say{' '}
                <span className={`greeting-rotate${animating ? ' is-out' : ''}`} aria-live="polite">
                  {greetings[index]}
                </span>
              </h1>
              <p>
                Are you looking for collaboration, want to make enquiries, or just want to say Hi? Do
                not hesitate to contact me.
              </p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <form className="contact-form" onSubmit={onSubmit}>
              <label>
                <span className="sr-only">Full Name</span>
                <input name="name" type="text" placeholder="Full Name*" required />
              </label>
              <label>
                <span className="sr-only">Email Address</span>
                <input name="email" type="email" placeholder="Email Address*" required />
              </label>
              <label>
                <span className="sr-only">Discussion Topic</span>
                <input name="topic" type="text" placeholder="Discussion Topic*" required />
              </label>
              <label>
                <span className="sr-only">Message</span>
                <textarea name="message" placeholder="Enter Your Message*" rows={6} required />
              </label>
              <button type="submit" className="btn-submit">
                {sent ? 'Opening WhatsApp…' : 'Send Message'}
              </button>
            </form>
          </Reveal>
        </div>
      </section>
      <Contact />
    </>
  )
}
