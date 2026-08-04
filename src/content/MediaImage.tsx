import { useEffect, useState, type ImgHTMLAttributes } from 'react'
import { getMedia, isMediaSrc, mediaIdFromSrc } from './mediaDb'

type MediaImageProps = ImgHTMLAttributes<HTMLImageElement> & {
  src: string
}

const urlCache = new Map<string, string>()

export function MediaImage({ src, alt = '', ...rest }: MediaImageProps) {
  const [resolved, setResolved] = useState(() => {
    if (!isMediaSrc(src)) return src
    return urlCache.get(src) ?? ''
  })

  useEffect(() => {
    let revoked: string | null = null
    let cancelled = false

    if (!isMediaSrc(src)) {
      setResolved(src)
      return
    }

    const cached = urlCache.get(src)
    if (cached) {
      setResolved(cached)
      return
    }

    setResolved('')
    const id = mediaIdFromSrc(src)
    void getMedia(id).then((record) => {
      if (cancelled || !record) return
      const url = URL.createObjectURL(record.blob)
      urlCache.set(src, url)
      revoked = url
      setResolved(url)
    })

    return () => {
      cancelled = true
      // Keep blob URLs in cache for reuse across the session; only clean unused ones on unmount of last consumer would be complex.
      void revoked
    }
  }, [src])

  if (!resolved) {
    return <div className="media-image-skeleton" aria-hidden style={{ background: '#222', minHeight: 40 }} />
  }

  return <img src={resolved} alt={alt} {...rest} />
}

/** Resolve a content src (path or media:) to a displayable URL for non-img uses. */
export function useResolvedSrc(src: string) {
  const [resolved, setResolved] = useState(() => {
    if (!isMediaSrc(src)) return src
    return urlCache.get(src) ?? ''
  })

  useEffect(() => {
    let cancelled = false
    if (!isMediaSrc(src)) {
      setResolved(src)
      return
    }
    const cached = urlCache.get(src)
    if (cached) {
      setResolved(cached)
      return
    }
    void getMedia(mediaIdFromSrc(src)).then((record) => {
      if (cancelled || !record) return
      const url = URL.createObjectURL(record.blob)
      urlCache.set(src, url)
      setResolved(url)
    })
    return () => {
      cancelled = true
    }
  }, [src])

  return resolved
}
