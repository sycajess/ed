import { useEffect, useRef, useState, type DragEvent, type FormEvent } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, 2200)
    return () => window.clearTimeout(id)
  }, [onDone])
  return <div className="admin-toast">{message}</div>
}

export function AdminProjectEdit() {
  const { projectId } = useParams()
  const navigate = useNavigate()
  const {
    content,
    addProject,
    updateProject,
    addImagesToProject,
    removeImageFromProject,
    setProjectCover,
    addProjectCategory,
    removeProjectCategory,
  } = useContent()

  const isNew = projectId === 'new'
  const existing = content.projects.find((p) => p.id === projectId)
  const availableCategories = content.projectCategories

  const [title, setTitle] = useState(existing?.title ?? '')
  const [categories, setCategories] = useState<string[]>(
    existing?.categories ?? ['Photography'],
  )
  const [newCategory, setNewCategory] = useState('')
  const [uploading, setUploading] = useState(false)
  const [dragOver, setDragOver] = useState(false)
  const [toast, setToast] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (existing) {
      setTitle(existing.title)
      setCategories(existing.categories)
    }
  }, [existing])

  if (!isNew && !existing) {
    return <Navigate to="/admin/projects" replace />
  }

  function toggleCategory(cat: string) {
    setCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    )
  }

  function handleAddCategory(e: FormEvent) {
    e.preventDefault()
    const cleaned = newCategory.trim()
    if (!cleaned) return
    const added = addProjectCategory(cleaned)
    if (!added) {
      setToast('That category already exists')
      return
    }
    setCategories((prev) => (prev.includes(cleaned) ? prev : [...prev, cleaned]))
    setNewCategory('')
    setToast(`Added “${cleaned}” — it will show in portfolio filters`)
  }

  function handleRemoveCategory(cat: string) {
    removeProjectCategory(cat)
    setCategories((prev) => prev.filter((c) => c !== cat))
    setToast(`Removed “${cat}”`)
  }

  function saveMeta() {
    if (!title.trim()) {
      setToast('Add a project title first')
      return
    }
    const nextCategories = categories.length ? categories : [availableCategories[0] || 'Photography']
    if (isNew) {
      const id = title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '')
      addProject({
        id,
        title: title.trim(),
        cover: '',
        categories: nextCategories,
        images: [],
      })
      setToast('Project created')
      navigate(`/admin/projects/${id}`, { replace: true })
      return
    }
    if (!existing) return
    updateProject(existing.id, {
      title: title.trim(),
      categories: nextCategories,
    })
    setToast('Project details saved')
  }

  async function handleFiles(files: FileList | File[] | null) {
    if (!files || !existing) return
    const list = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (!list.length) return
    setUploading(true)
    try {
      await addImagesToProject(existing.id, list)
      setToast(`Uploaded ${list.length} photo${list.length === 1 ? '' : 's'}`)
    } finally {
      setUploading(false)
    }
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragOver(false)
    void handleFiles(e.dataTransfer.files)
  }

  return (
    <>
      <header className="admin-top">
        <div>
          <p>
            <Link to="/admin/projects" style={{ color: 'var(--admin-muted)' }}>
              Projects
            </Link>{' '}
            / {isNew ? 'New' : existing?.title}
          </p>
          <h1>{isNew ? 'New project folder' : 'Edit project'}</h1>
        </div>
        <button type="button" className="admin-btn" onClick={saveMeta}>
          {isNew ? 'Create folder' : 'Save details'}
        </button>
      </header>

      <section className="admin-panel">
        <h2>Details</h2>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Project title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Street Photography"
            />
          </label>
          <div className="admin-field">
            <span>Categories (portfolio filters)</span>
            <div className="admin-checkboxes">
              {availableCategories.map((cat) => (
                <label key={cat} className="admin-cat-chip">
                  <input
                    type="checkbox"
                    checked={categories.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                  />
                  {cat}
                  <button
                    type="button"
                    className="admin-cat-chip__remove"
                    aria-label={`Remove category ${cat}`}
                    title="Remove category"
                    onClick={(e) => {
                      e.preventDefault()
                      e.stopPropagation()
                      handleRemoveCategory(cat)
                    }}
                  >
                    ×
                  </button>
                </label>
              ))}
            </div>
            <form className="admin-cat-add" onSubmit={handleAddCategory}>
              <input
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                placeholder="Add a new category…"
                aria-label="New category name"
              />
              <button type="submit" className="admin-btn admin-btn--ghost admin-btn--sm">
                Add
              </button>
            </form>
            <p className="admin-hint">
              New categories appear as filters on the Portfolio page.
            </p>
          </div>
        </div>
      </section>

      {!isNew && existing && (
        <section className="admin-panel">
          <div className="admin-panel__head">
            <h2>Photos ({existing.images.length})</h2>
            <button
              type="button"
              className="admin-btn admin-btn--ghost admin-btn--sm"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
            >
              {uploading ? 'Uploading…' : 'Add photos'}
            </button>
          </div>

          <label
            className={`admin-upload${dragOver ? ' is-drag' : ''}`}
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={(e) => void handleFiles(e.target.files)}
            />
            <strong>{uploading ? 'Uploading…' : 'Drop photos here'}</strong>
            <span>or use Add photos</span>
          </label>

          <div className="admin-photo-grid">
            {existing.images.map((img) => (
              <div
                key={img.id}
                className={`admin-photo${existing.cover === img.src ? ' is-cover' : ''}`}
              >
                <MediaImage src={img.src} alt={img.alt} />
                <div className="admin-photo__actions">
                  <button type="button" onClick={() => setProjectCover(existing.id, img.src)}>
                    Cover
                  </button>
                  <button
                    type="button"
                    onClick={() => void removeImageFromProject(existing.id, img.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}
