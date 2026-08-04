import { useEffect, useRef, useState } from 'react'

type DigitColumnProps = {
  value: number
  active: boolean
}

export function DigitColumn({ value, active }: DigitColumnProps) {
  return (
    <div className="digit-column" aria-hidden="true">
      <ul
        className="digit-column__track"
        style={{ transform: active ? `translateY(-${value * 10}%)` : 'translateY(0)' }}
      >
        {Array.from({ length: 10 }, (_, digit) => (
          <li key={digit}>{digit}</li>
        ))}
      </ul>
    </div>
  )
}

export function useCounter(end: number, duration = 2200, startOnView = true) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(!startOnView)
  const ref = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (!startOnView) return

    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.35 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [startOnView])

  useEffect(() => {
    if (!started) return

    let frame = 0
    const totalFrames = Math.round(duration / 16)
    const increment = end / totalFrames

    const tick = () => {
      frame += 1
      if (frame >= totalFrames) {
        setCount(end)
        return
      }
      setCount(Math.min(end, Math.round(increment * frame)))
      requestAnimationFrame(tick)
    }

    requestAnimationFrame(tick)
  }, [started, end, duration])

  const digits = String(count).padStart(2, '0').split('').map(Number)

  return { count, digits, started, ref }
}
