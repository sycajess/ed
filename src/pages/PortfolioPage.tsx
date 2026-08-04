import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Contact } from '../components/Contact'
import { Reveal } from '../components/Reveal'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function PortfolioPage() {
  const { content } = useContent()
  const { projects, projectCategories } = content
  const filters = ['All', ...projectCategories]

  const [filter, setFilter] = useState('All')
  const [phase, setPhase] = useState<'idle' | 'out' | 'in'>('idle')
  const [outMotion, setOutMotion] = useState('All')
  const [inMotion, setInMotion] = useState('All')
  const pendingFilter = useRef<string | null>(null)
  const timer = useRef<number | null>(null)

  const motionKey = (value: string) => value.toLowerCase().replace(/\s+/g, '-')

  const visible =
    filter === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(filter))

  useEffect(() => {
    if (filter !== 'All' && !projectCategories.includes(filter)) {
      setFilter('All')
    }
  }, [filter, projectCategories])

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  const changeFilter = (next: string) => {
    if (next === filter || phase === 'out') return
    pendingFilter.current = next
    setOutMotion(filter)
    setPhase('out')
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => {
      const applied = pendingFilter.current ?? next
      pendingFilter.current = null
      setFilter(applied)
      setInMotion(applied)
      setPhase('in')
      timer.current = window.setTimeout(() => setPhase('idle'), 780)
    }, 320)
  }

  const masonryClass = [
    'portfolio-masonry',
    phase === 'out' ? `is-exiting portfolio-out--${motionKey(outMotion)}` : '',
    phase === 'in' ? `is-entering portfolio-in--${motionKey(inMotion)}` : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <>
      <section className="portfolio-page section-pad">
        <Reveal>
          <div className="portfolio-page__header">
            <h2>My Works</h2>
            <a href="#works" className="portfolio-page__see-more">
              See more
            </a>
          </div>
        </Reveal>

        <Reveal delay={100}>
          <ul className="portfolio-filters" id="works" role="tablist" aria-label="Filter works">
            {filters.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={filter === item}
                  className={filter === item ? 'is-active' : undefined}
                  onClick={() => changeFilter(item)}
                >
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </Reveal>

        <div className={masonryClass} key={filter}>
          {visible.map((project, index) => (
            <article
              key={project.id}
              className={`portfolio-card ${index % 2 === 1 ? 'portfolio-card--offset' : ''}`}
              style={{ '--card-i': index } as CSSProperties}
            >
              <div className="portfolio-card__media">
                <MediaImage src={project.cover} alt={project.title} loading="lazy" />
              </div>
              <h5>{project.title}</h5>
              <p className="portfolio-card__cats">{project.categories.join(' ')}</p>
            </article>
          ))}
        </div>
      </section>
      <Contact />
    </>
  )
}
