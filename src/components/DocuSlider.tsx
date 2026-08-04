import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { MediaImage } from '../content/MediaImage'
import type { GalleryImage, Project } from '../content/types'
import { useScrollLock } from '../hooks/useScrollLock'

type DocuSliderProps = {
  project: Project
  onClose: () => void
  intervalMs?: number
}

function projectFrames(project: Project): GalleryImage[] {
  const list = Array.isArray(project.images) ? project.images : []
  if (list.length > 0) return list
  if (project.cover) {
    return [{ id: `${project.id}-cover`, src: project.cover, alt: project.title }]
  }
  return []
}

export function DocuSlider({ project, onClose, intervalMs = 3800 }: DocuSliderProps) {
  const images = projectFrames(project)
  const [index, setIndex] = useState(0)
  const [tick, setTick] = useState(0)
  const touchX = useRef<number | null>(null)

  useScrollLock(true)

  const safeIndex = images.length ? index % images.length : 0
  const current = images[safeIndex]

  const bump = (delta: number) => {
    if (!images.length) return
    setIndex((currentIdx) => (currentIdx + delta + images.length) % images.length)
    setTick((t) => t + 1)
  }

  const jumpTo = (i: number) => {
    setIndex(i)
    setTick((t) => t + 1)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') bump(1)
      if (e.key === 'ArrowLeft') bump(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [images.length, onClose])

  useEffect(() => {
    if (images.length < 2) return
    const id = window.setInterval(() => {
      setIndex((currentIdx) => (currentIdx + 1) % images.length)
      setTick((t) => t + 1)
    }, intervalMs)
    return () => window.clearInterval(id)
  }, [images.length, intervalMs, safeIndex])

  if (!current) {
    return createPortal(
      <div className="docu-slider" role="dialog" aria-modal="true">
        <div className="docu-slider__backdrop" onClick={onClose} />
        <div className="docu-slider__stage docu-slider__stage--empty">
          <p>No frames available for this story.</p>
          <button type="button" className="docu-slider__close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
      </div>,
      document.body,
    )
  }

  return createPortal(
    <div
      className="docu-slider"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} documentary slideshow`}
      onTouchStart={(e) => {
        touchX.current = e.changedTouches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchX.current == null) return
        const dx = (e.changedTouches[0]?.clientX ?? touchX.current) - touchX.current
        if (Math.abs(dx) > 48) bump(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
    >
      <div className="docu-slider__backdrop" onClick={onClose} />

      <div className="docu-slider__stage">
        <div className="docu-slider__progress" aria-hidden="true">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              className={[
                'docu-slider__seg',
                i < safeIndex ? 'is-done' : '',
                i === safeIndex ? 'is-active' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => jumpTo(i)}
              aria-label={`Show next frame`}
            >
              {i === safeIndex && images.length > 1 && (
                <span
                  key={tick}
                  className="docu-slider__seg-fill"
                  style={{ animationDuration: `${intervalMs}ms` }}
                />
              )}
              {i < safeIndex && <span className="docu-slider__seg-fill is-complete" />}
            </button>
          ))}
        </div>

        <div className="docu-slider__frame" key={`${current.id}-${tick}`}>
          <button type="button" className="docu-slider__close" onClick={onClose} aria-label="Close">
            ×
          </button>
          <MediaImage
            src={current.src}
            alt={current.alt || project.title}
            className="docu-slider__img"
          />
        </div>

        <div className="docu-slider__meta">
          <p className="docu-slider__kicker">Documentary</p>
          <h3 className="docu-slider__title">{project.title}</h3>
        </div>
      </div>
    </div>,
    document.body,
  )
}
