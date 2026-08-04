import { Link } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function AdminOverview() {
  const { content, galleryImages } = useContent()
  const photoCount = content.projects.reduce((sum, p) => sum + p.images.length, 0)
  const mosaic = content.projects.filter((p) => p.cover).slice(0, 3)

  return (
    <>
      <header className="admin-top">
        <div>
          <p>Dashboard</p>
          <h1>Welcome back</h1>
          <p className="admin-top__sub">
            Your studio at a glance — projects, photos, and the words that carry the brand.
          </p>
        </div>
        <Link to="/admin/projects" className="admin-btn">
          Manage projects
        </Link>
      </header>

      <div className="admin-overview-hero">
        <div className="admin-overview-hero__banner">
          <p>Live portfolio</p>
          <h2>{content.siteMeta.name}</h2>
          <span>
            {content.projects.length} projects · {photoCount} photos curated
          </span>
        </div>
        <div className="admin-overview-mosaic">
          {mosaic.map((project) => (
            <Link key={project.id} to={`/admin/projects/${project.id}`} title={project.title}>
              <MediaImage src={project.cover} alt={project.title} />
            </Link>
          ))}
        </div>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <strong>{content.projects.length}</strong>
          <span>Projects</span>
        </div>
        <div className="admin-stat">
          <strong>{photoCount}</strong>
          <span>Photos</span>
        </div>
        <div className="admin-stat">
          <strong>{galleryImages.length}</strong>
          <span>On home gallery</span>
        </div>
        <div className="admin-stat">
          <strong>{content.fieldsOfInterest.length}</strong>
          <span>Interest fields</span>
        </div>
      </div>

      <div className="admin-grid-2">
        <section className="admin-panel">
          <div className="admin-panel__head">
            <h2>Quick actions</h2>
          </div>
          <div className="admin-actions admin-actions--stack">
            <Link to="/admin/projects/new" className="admin-btn">
              New project folder
            </Link>
            <Link to="/admin/content" className="admin-btn admin-btn--ghost">
              Edit hero & about
            </Link>
            <Link to="/admin/contact" className="admin-btn admin-btn--ghost">
              Update contact links
            </Link>
          </div>
        </section>

        <section className="admin-panel">
          <div className="admin-panel__head">
            <h2>Recent projects</h2>
            <Link to="/admin/projects" className="admin-btn admin-btn--ghost admin-btn--sm">
              See all
            </Link>
          </div>
          <div className="admin-project-list">
            {content.projects.slice(0, 4).map((project) => (
              <Link
                key={project.id}
                to={`/admin/projects/${project.id}`}
                className="admin-project-row"
              >
                <div className="admin-project-row__thumb">
                  {project.cover ? <MediaImage src={project.cover} alt="" /> : null}
                </div>
                <div>
                  <h3>{project.title}</h3>
                  <p>
                    {project.images.length} photo{project.images.length === 1 ? '' : 's'} ·{' '}
                    {project.categories.join(', ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  )
}
