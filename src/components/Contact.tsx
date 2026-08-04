import { Link } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { Reveal } from './Reveal'

export function Contact() {
  const { content } = useContent()
  const { contactInfo } = content

  return (
    <section id="contact" className="contact section-pad home-section">
      <Reveal>
        <div className="contact__row">
          <div className="contact__copy">
            <h2>If you would like to collaborate, make enquires or just want to say hello.</h2>
            <a
              href={contactInfo.whatsapp}
              className="btn-primary"
              target="_blank"
              rel="noreferrer"
            >
              Send a Message
            </a>
          </div>

          <ul className="contact__social">
            <li>
              <a href={contactInfo.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={contactInfo.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            </li>
            <li>
              <Link to="/contact">Contact Form</Link>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  )
}
