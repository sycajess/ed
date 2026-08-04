import { useState } from 'react'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'
import { DigitColumn, useCounter } from '../hooks/useCounter'
import { Reveal } from './Reveal'

export function About() {
  const { content } = useContent()
  const { about, portraitImage } = content
  const [expanded, setExpanded] = useState(false)
  const { digits, started, ref } = useCounter(about.stat)

  return (
    <section id="about" className="about-home home-section" ref={ref}>
      <div className="about-home__split">
        <aside className="about-home__label section-pad">
          <div className="about-home__label-inner">
            <h5 className="section-kicker">{about.label}</h5>
            <h5 className="about__name">{about.name}</h5>
          </div>
        </aside>

        <div className="about-home__main">
          <Reveal className="reveal--zoom">
            <figure className="about-home__portrait">
              <MediaImage
                src={portraitImage.src}
                alt={portraitImage.alt}
                loading="lazy"
                decoding="async"
              />
            </figure>
          </Reveal>

          <Reveal delay={150}>
            <div className="about-home__under">
              <div className="about__stat">
                <div className="about__counter" aria-label={`${about.stat} ${about.statLabel}`}>
                  {digits.map((digit, index) => (
                    <DigitColumn key={index} value={digit} active={started} />
                  ))}
                </div>
                <p className="about__stat-label">
                  <span>featured photography</span>
                  <span>projects</span>
                </p>
              </div>

              <div className="about__bio">
                <p>{about.bio}</p>
                {expanded && <p className="about__bio-extra">{about.extendedBio}</p>}
                <button type="button" className="btn-primary" onClick={() => setExpanded((v) => !v)}>
                  {expanded ? 'Show Less' : 'Read More'}
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
