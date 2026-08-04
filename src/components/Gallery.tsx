import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { MediaImage, useResolvedSrc } from '../content/MediaImage'
import { useScrollLock } from '../hooks/useScrollLock'
import { Reveal } from './Reveal'

type GalleryProps = {
  seeAllTo?: string
  /** Wait for hero text before images start revealing */
  startDelay?: number
}

function LightboxImage({ src }: { src: string }) {
  const resolved = useResolvedSrc(src)
  if (!resolved) return null
  return <img src={resolved} alt="" className="lightbox__img" />
}

export function Gallery({ seeAllTo = '/portfolio', startDelay = 0 }: GalleryProps) {
  const { galleryImages } = useContent()
  const [lightbox, setLightbox] = useState<string | null>(null)
  const [ready, setReady] = useState(startDelay === 0)

  useScrollLock(Boolean(lightbox))

  useEffect(() => {
    if (startDelay === 0) return
    const id = window.setTimeout(() => setReady(true), startDelay)
    return () => window.clearTimeout(id)
  }, [startDelay])

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <>
      <section id="portfolio" className={`gallery home-section${ready ? ' is-ready' : ''}`}>
        <div className="gallery__grid">
          {galleryImages.map((image, index) => (
            <Reveal
              key={image.id}
              enabled={ready}
              delay={(index % 8) * 70}
              className="gallery__reveal"
            >
              <button
                type="button"
                className="gallery__item"
                onClick={() => setLightbox(image.src)}
              >
                <MediaImage
                  src={image.src}
                  alt={image.alt}
                  loading={index < 8 ? 'eager' : 'lazy'}
                  decoding="async"
                />
                <span className="gallery__overlay" aria-hidden="true" />
              </button>
            </Reveal>
          ))}
        </div>

        {ready && (
          <Reveal delay={200}>
            <div className="gallery__cta">
              <Link to={seeAllTo} className="btn-primary">
                See All My Works
              </Link>
            </div>
          </Reveal>
        )}
      </section>

      {lightbox &&
        createPortal(
          <div
            className="lightbox is-open"
            role="dialog"
            aria-modal="true"
            onClick={() => setLightbox(null)}
          >
            <button
              type="button"
              className="lightbox__close"
              aria-label="Close"
              onClick={() => setLightbox(null)}
            >
              ×
            </button>
            <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
              <LightboxImage src={lightbox} />
            </div>
          </div>,
          document.body,
        )}
    </>
  )
}
