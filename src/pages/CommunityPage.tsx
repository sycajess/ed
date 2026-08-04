import { useState } from 'react'
import { Contact } from '../components/Contact'
import { DocuSlider } from '../components/DocuSlider'
import { Reveal } from '../components/Reveal'
import { useContent } from '../content/ContentProvider'
import { MediaImage, useResolvedSrc } from '../content/MediaImage'
import type { Project } from '../content/types'

export function CommunityPage() {
  const { communityProjects } = useContent()
  const featured = communityProjects[0]
  const heroSrc = useResolvedSrc(featured?.cover ?? '/images/galamsey/main.jpg')
  const [active, setActive] = useState<Project | null>(null)

  const openProject = (project: Project) => setActive(project)

  return (
    <>
      <section
        className="community-hero"
        style={
          heroSrc
            ? { backgroundImage: `url(${heroSrc})` }
            : { backgroundColor: '#111' }
        }
      >
        <div className="community-hero__overlay section-pad">
          <h1>Community Projects</h1>
          <p className="community-hero__tagline">
            Photography. Documentary. Story Telling. <span aria-hidden="true">→</span>
          </p>
          {featured && (
            <button type="button" className="btn-orange" onClick={() => openProject(featured)}>
              <span className="btn-orange__play" aria-hidden="true" />
              Watch Full Documentary Here
            </button>
          )}
        </div>
      </section>

      <section id="projects" className="list-page section-pad">
        <div className="portfolio-masonry">
          {communityProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 90} className="portfolio-masonry__item">
              <article id={`project-${project.id}`} className="portfolio-card portfolio-card--story">
                <button
                  type="button"
                  className="portfolio-card__hit"
                  onClick={() => openProject(project)}
                  aria-label={`Open ${project.title} documentary`}
                >
                  <div className="portfolio-card__media">
                    <MediaImage src={project.cover} alt={project.title} loading="lazy" />
                    <span className="portfolio-card__play" aria-hidden="true" />
                  </div>
                  <h5>{project.title}</h5>
                  <p className="portfolio-card__cats">{project.categories.join(' ')}</p>
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {active && <DocuSlider project={active} onClose={() => setActive(null)} />}

      <Contact />
    </>
  )
}
