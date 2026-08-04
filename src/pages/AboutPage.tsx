import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Contact } from '../components/Contact'
import { Reveal } from '../components/Reveal'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function AboutPage() {
  const { content } = useContent()
  const { aboutPage, contactInfo, siteMeta } = content
  const [visionOpen, setVisionOpen] = useState(false)

  return (
    <>
      <section className="about-hero">
        <div className="about-hero__media">
          <MediaImage
            src={aboutPage.portrait}
            alt=""
            aria-hidden="true"
            className="about-hero__image about-hero__image--fill"
            fetchPriority="high"
          />
          <MediaImage
            src={aboutPage.portrait}
            alt={siteMeta.name}
            className="about-hero__image about-hero__image--fit"
            fetchPriority="high"
          />
        </div>
        <div className="about-hero__overlay">
          <h1 className="about-hero__name">
            {aboutPage.nameLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <Link to="/portfolio" className="about-hero__tagline">
            {aboutPage.tagline} <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="about-body section-pad">
        <div className="about-body__grid">
          <Reveal>
            <aside className="about-body__aside">
              <h5 className="about-body__name">{siteMeta.name.toUpperCase()}</h5>
            </aside>
          </Reveal>

          <Reveal delay={120}>
            <div className="about-body__main">
              {aboutPage.body.split('\n\n').map((para) => (
                <p key={para.slice(0, 40)}>{para}</p>
              ))}

              <div className="about-vision">
                <button
                  type="button"
                  className="about-vision__toggle"
                  aria-expanded={visionOpen}
                  onClick={() => setVisionOpen((v) => !v)}
                >
                  <h4>{aboutPage.visionTitle}</h4>
                  <span aria-hidden="true">{visionOpen ? '−' : '+'}</span>
                </button>
                {visionOpen && (
                  <div className="about-vision__content">
                    {aboutPage.vision.map((para) => (
                      <p key={para.slice(0, 40)}>{para}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={180}>
          <div className="about-collab">
            <p className="about-collab__label">Looking for collaboration?</p>
            <a
              href={contactInfo.whatsapp}
              className="about-collab__link"
              target="_blank"
              rel="noreferrer"
            >
              Click Here
            </a>
            <ul className="about-collab__icons">
              <li>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="about-collab__icon"
                  aria-label="Send a message"
                  title="Send a message"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M4 6h16v12H4V6zm0 0l8 7 8-7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactInfo.phone}`}
                  className="about-collab__icon"
                  aria-label="Call"
                  title="Call"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M6.5 3.5l3 2.2-1.4 2.2a12.5 12.5 0 006 6l2.2-1.4 2.2 3A15 15 0 017.5 20 13.5 13.5 0 013.5 6.5l3-3z"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href={contactInfo.whatsapp}
                  className="about-collab__icon"
                  aria-label="WhatsApp"
                  title="WhatsApp"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      d="M12 3.5a8 8 0 00-6.9 12l-1 3.5 3.6-.9A8 8 0 1012 3.5zm0 2a6 6 0 016 6 6 6 0 01-9.3 5l-.4-.2-2.1.5.5-2-.2-.4A6 6 0 0112 5.5zm-2.3 3.2c-.2 0-.5.1-.7.4-.2.3-.8.8-.8 1.9s.8 2.2.9 2.3c.1.2 1.6 2.6 4 3.5 2 .8 2.4.6 2.8.6.4 0 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-1.5-.7c-.2-.1-.3 0-.5.1l-.7.8c-.1.1-.3.2-.5.1-.2-.1-1-.4-1.9-1.2-.7-.6-1.2-1.4-1.3-1.6-.1-.2 0-.3.1-.4l.5-.6c.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.6-.4z"
                      fill="currentColor"
                    />
                  </svg>
                </a>
              </li>
            </ul>
          </div>
        </Reveal>
      </section>

      <Contact />
    </>
  )
}
