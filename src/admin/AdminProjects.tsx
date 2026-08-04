import { Link } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

export function AdminProjects() {
  const { content, deleteProject } = useContent()

  return (
    <>
      <header className="admin-top">
        <div>
          <p>Portfolio folders</p>
          <h1>Projects & photos</h1>
        </div>
        <Link to="/admin/projects/new" className="admin-btn">
          New project
        </Link>
      </header>

      <section className="admin-panel">
        <div className="admin-panel__head">
          <h2>{content.projects.length} project folders</h2>
        </div>
        {content.projects.length === 0 ? (
          <div className="admin-empty">
            <p>No projects yet. Create a folder, then upload photos into it.</p>
            <Link to="/admin/projects/new" className="admin-btn" style={{ marginTop: '1rem' }}>
              Create first project
            </Link>
          </div>
        ) : (
          <div className="admin-project-list">
            {content.projects.map((project) => (
              <div key={project.id} className="admin-project-row" style={{ cursor: 'default' }}>
                <Link
                  to={`/admin/projects/${project.id}`}
                  className="admin-project-row__thumb"
                  style={{ display: 'block' }}
                >
                  {project.cover ? <MediaImage src={project.cover} alt="" /> : null}
                </Link>
                <Link to={`/admin/projects/${project.id}`} style={{ color: 'inherit', textDecoration: 'none' }}>
                  <h3>{project.title}</h3>
                  <p>
                    {project.images.length} photo{project.images.length === 1 ? '' : 's'} ·{' '}
                    {project.categories.join(', ') || 'No categories'}
                  </p>
                </Link>
                <div className="admin-project-row__meta admin-actions" style={{ marginTop: 0 }}>
                  <Link
                    to={`/admin/projects/${project.id}`}
                    className="admin-btn admin-btn--ghost admin-btn--sm"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="admin-btn admin-btn--danger admin-btn--sm"
                    onClick={() => {
                      if (
                        window.confirm(
                          `Delete “${project.title}” and its uploaded photos from this browser?`,
                        )
                      ) {
                        deleteProject(project.id)
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  )
}
