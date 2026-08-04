import { useContent } from '../content/ContentProvider'

export function TrustedClients() {
  const { content } = useContent()
  const trustedClients = [
    { label: content.siteMeta.featuredIn, sublabel: 'Featured in' },
    { label: content.siteMeta.location, sublabel: 'Based in' },
  ]

  return (
    <section id="featured" className="trusted section-pad">
      <div className="trusted__layout">
        <h6 className="trusted__title">Trusted Clients</h6>
        <ul className="trusted__list">
          {trustedClients.map((item) => (
            <li key={item.label}>
              <span className="trusted__badge">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
