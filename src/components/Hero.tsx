import { useContent } from '../content/ContentProvider'

export function Hero() {
  const { content } = useContent()
  const { hero } = content

  return (
    <section id="home" className="hero section-pad hero--enter home-section">
      <h1 className="hero__line">{hero.line1}</h1>
      <h2 className="hero__line hero__line--2">{hero.line2}</h2>
    </section>
  )
}
