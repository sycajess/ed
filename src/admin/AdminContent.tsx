import { useEffect, useState } from 'react'
import { useContent } from '../content/ContentProvider'
import { MediaImage } from '../content/MediaImage'

function Toast({ message, onDone }: { message: string; onDone: () => void }) {
  useEffect(() => {
    const id = window.setTimeout(onDone, 2200)
    return () => window.clearTimeout(id)
  }, [onDone])
  return <div className="admin-toast">{message}</div>
}

export function AdminContent() {
  const { content, setSection, updateField, addField, removeField, uploadPortrait } =
    useContent()
  const [hero, setHero] = useState(content.hero)
  const [about, setAbout] = useState(content.about)
  const [aboutPage, setAboutPage] = useState(content.aboutPage)
  const [siteMeta, setSiteMeta] = useState(content.siteMeta)
  const [toast, setToast] = useState('')

  useEffect(() => {
    setHero(content.hero)
    setAbout(content.about)
    setAboutPage(content.aboutPage)
    setSiteMeta(content.siteMeta)
  }, [content.hero, content.about, content.aboutPage, content.siteMeta])

  function saveSite() {
    setSection('hero', hero)
    setSection('about', about)
    setSection('aboutPage', {
      ...aboutPage,
      nameLines: [
        aboutPage.nameLines[0] || 'EKOW',
        aboutPage.nameLines[1] || 'DANIELS',
      ],
    })
    setSection('siteMeta', siteMeta)
    setToast('Site text saved')
  }

  async function onPortrait(files: FileList | null) {
    const file = files?.[0]
    if (!file) return
    await uploadPortrait(file)
    setToast('Portrait updated')
  }

  return (
    <>
      <header className="admin-top">
        <div>
          <p>Copy & branding</p>
          <h1>Site text</h1>
        </div>
        <button type="button" className="admin-btn" onClick={saveSite}>
          Save changes
        </button>
      </header>

      <section className="admin-panel">
        <h2>Brand & hero</h2>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Display name</span>
            <input
              value={siteMeta.name}
              onChange={(e) => setSiteMeta({ ...siteMeta, name: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Browser tab title</span>
            <input
              value={siteMeta.title}
              onChange={(e) => setSiteMeta({ ...siteMeta, title: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Location</span>
            <input
              value={siteMeta.location}
              onChange={(e) => setSiteMeta({ ...siteMeta, location: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Featured in</span>
            <input
              value={siteMeta.featuredIn}
              onChange={(e) => setSiteMeta({ ...siteMeta, featuredIn: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Hero line 1</span>
            <input
              value={hero.line1}
              onChange={(e) => setHero({ ...hero, line1: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Hero line 2</span>
            <input
              value={hero.line2}
              onChange={(e) => setHero({ ...hero, line2: e.target.value })}
            />
          </label>
        </div>
      </section>

      <section className="admin-panel">
        <h2>Home about</h2>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>Section label</span>
            <input
              value={about.label}
              onChange={(e) => setAbout({ ...about, label: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Name under label</span>
            <input
              value={about.name}
              onChange={(e) => setAbout({ ...about, name: e.target.value })}
            />
          </label>
          <label className="admin-field">
            <span>Stat number</span>
            <input
              type="number"
              value={about.stat}
              onChange={(e) => setAbout({ ...about, stat: Number(e.target.value) || 0 })}
            />
          </label>
          <label className="admin-field">
            <span>Stat label</span>
            <input
              value={about.statLabel}
              onChange={(e) => setAbout({ ...about, statLabel: e.target.value })}
            />
          </label>
        </div>
        <label className="admin-field" style={{ marginTop: '1rem' }}>
          <span>Short bio</span>
          <textarea
            rows={4}
            value={about.bio}
            onChange={(e) => setAbout({ ...about, bio: e.target.value })}
          />
        </label>
        <label className="admin-field" style={{ marginTop: '1rem' }}>
          <span>Extended bio (Read more)</span>
          <textarea
            rows={3}
            value={about.extendedBio}
            onChange={(e) => setAbout({ ...about, extendedBio: e.target.value })}
          />
        </label>
      </section>

      <section className="admin-panel">
        <h2>About page</h2>
        <div className="admin-grid-2" style={{ marginBottom: '1rem' }}>
          <div>
            <p style={{ margin: '0 0 0.5rem', color: 'var(--admin-muted)', fontSize: '0.85rem' }}>
              Portrait photo
            </p>
            <div style={{ width: 160, aspectRatio: '3/4', overflow: 'hidden', background: '#111' }}>
              <MediaImage src={aboutPage.portrait} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <label className="admin-btn admin-btn--ghost admin-btn--sm" style={{ marginTop: '0.75rem' }}>
              Upload new portrait
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => void onPortrait(e.target.files)}
              />
            </label>
          </div>
          <div className="admin-grid-2" style={{ gridTemplateColumns: '1fr' }}>
            <label className="admin-field">
              <span>Tagline</span>
              <input
                value={aboutPage.tagline}
                onChange={(e) => setAboutPage({ ...aboutPage, tagline: e.target.value })}
              />
            </label>
            <label className="admin-field">
              <span>Name line 1</span>
              <input
                value={aboutPage.nameLines[0]}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    nameLines: [e.target.value, aboutPage.nameLines[1]],
                  })
                }
              />
            </label>
            <label className="admin-field">
              <span>Name line 2</span>
              <input
                value={aboutPage.nameLines[1]}
                onChange={(e) =>
                  setAboutPage({
                    ...aboutPage,
                    nameLines: [aboutPage.nameLines[0], e.target.value],
                  })
                }
              />
            </label>
            <label className="admin-field">
              <span>Vision title</span>
              <input
                value={aboutPage.visionTitle}
                onChange={(e) => setAboutPage({ ...aboutPage, visionTitle: e.target.value })}
              />
            </label>
          </div>
        </div>
        <label className="admin-field">
          <span>About body (paragraphs separated by blank line)</span>
          <textarea
            rows={8}
            value={aboutPage.body}
            onChange={(e) => setAboutPage({ ...aboutPage, body: e.target.value })}
          />
        </label>
        <label className="admin-field" style={{ marginTop: '1rem' }}>
          <span>Vision paragraph 1</span>
          <textarea
            rows={3}
            value={aboutPage.vision[0] ?? ''}
            onChange={(e) =>
              setAboutPage({
                ...aboutPage,
                vision: [e.target.value, aboutPage.vision[1] ?? ''],
              })
            }
          />
        </label>
        <label className="admin-field" style={{ marginTop: '1rem' }}>
          <span>Vision paragraph 2</span>
          <textarea
            rows={3}
            value={aboutPage.vision[1] ?? ''}
            onChange={(e) =>
              setAboutPage({
                ...aboutPage,
                vision: [aboutPage.vision[0] ?? '', e.target.value],
              })
            }
          />
        </label>
      </section>

      <section className="admin-panel">
        <div className="admin-panel__head">
          <h2>Fields of interest</h2>
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm"
            onClick={() => addField({ title: 'New field', description: 'Describe this practice…' })}
          >
            Add field
          </button>
        </div>
        {content.fieldsOfInterest.map((field, index) => (
          <div
            key={`${field.title}-${index}`}
            className="admin-grid-2"
            style={{ marginBottom: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--admin-line)' }}
          >
            <label className="admin-field">
              <span>Title</span>
              <input
                value={field.title}
                onChange={(e) => updateField(index, { ...field, title: e.target.value })}
              />
            </label>
            <div className="admin-actions" style={{ alignItems: 'end', marginTop: 0 }}>
              <button
                type="button"
                className="admin-btn admin-btn--danger admin-btn--sm"
                onClick={() => removeField(index)}
              >
                Remove
              </button>
            </div>
            <label className="admin-field" style={{ gridColumn: '1 / -1' }}>
              <span>Description</span>
              <textarea
                rows={3}
                value={field.description}
                onChange={(e) => updateField(index, { ...field, description: e.target.value })}
              />
            </label>
          </div>
        ))}
      </section>

      {toast && <Toast message={toast} onDone={() => setToast('')} />}
    </>
  )
}
