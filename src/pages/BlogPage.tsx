import { Contact } from '../components/Contact'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function BlogPage() {
  const { content } = useContent()

  return (
    <>
      <section className="blog-page section-pad">
        <h1 className="blog-page__title">Blog</h1>
        <div className="blog-grid">
          {content.blogPosts.map((post) => (
            <article key={post.id} className="blog-card">
              <MediaImage src={post.image} alt="" loading="lazy" />
              <span className="blog-card__tag">{post.date}</span>
              <h3>{post.title}</h3>
              <p>[...]</p>
            </article>
          ))}
        </div>
      </section>
      <Contact />
    </>
  )
}
