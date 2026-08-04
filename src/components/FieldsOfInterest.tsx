import type { ReactNode } from 'react'
import { useContent } from '../content/ContentProvider'
import { Reveal } from './Reveal'

const icons: Record<string, ReactNode> = {
  Photography: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="6" width="18" height="14" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 6l1.5-2h5L16 6" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  Documentary: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 20V4l10 2.5v11L7 20z" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9.5c1.5-.4 3 .4 3.5 1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  'Story-Telling': (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h12M7 12h12M5 16h12" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
}

export function FieldsOfInterest() {
  const { content } = useContent()
  const { fieldsOfInterest } = content

  return (
    <section className="fields section-pad home-section">
      <div className="fields__layout">
        <aside className="fields__sticky">
          <h5 className="section-kicker fields__title">Fields of Interest</h5>
        </aside>
        <div className="fields__grid">
          {fieldsOfInterest.map((field, index) => (
            <Reveal
              key={field.title}
              className="reveal--slide fields__item"
              delay={index * 220}
            >
              <article>
                <span className="fields__icon">{icons[field.title] ?? icons.Photography}</span>
                <h3>{field.title}</h3>
                <p>{field.description}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
