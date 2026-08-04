import { Contact } from '../components/Contact'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function NewsPage() {
  const { content } = useContent()
  const [featured, ...rest] = content.newsItems
  if (!featured) return null

  return (
    <>
      <section className="news-page section-pad">
        <h1 className="news-page__title">{featured.title}</h1>
        <div className="news-page__feature">
          <MediaImage src={featured.image} alt="" />
        </div>
        <p className="news-page__excerpt">{featured.excerpt}</p>

        <div className="news-grid">
          {rest.map((item) => (
            <article key={item.id} className="news-card">
              <MediaImage src={item.image} alt="" loading="lazy" />
              <div className="news-card__meta">
                <strong>{item.title}</strong>
                <span>ekowdaniels_</span>
              </div>
            </article>
          ))}
        </div>
      </section>
      <Contact />
    </>
  )
}
