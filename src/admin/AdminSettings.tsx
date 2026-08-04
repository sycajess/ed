import { useRef, useState } from 'react'
import { useContent } from '../content/ContentProvider'
import { exportContentJson, importContentJson } from '../content/storage'

export function AdminSettings() {
  const { content, changePassword, resetToDefaults, replaceContent } = useContent()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  function savePassword() {
    setError('')
    if (password.length < 4) {
      setError('Use at least 4 characters.')
      return
    }
    if (password !== confirm) {
      setError('Passwords do not match.')
      return
    }
    changePassword(password)
    setPassword('')
    setConfirm('')
    setMessage('Password updated')
  }

  function downloadBackup() {
    const blob = new Blob([exportContentJson(content)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `ekow-content-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
    setMessage('Backup downloaded')
  }

  async function onImport(files: FileList | null) {
    const file = files?.[0]
    if (!file) return
    try {
      const text = await file.text()
      const next = importContentJson(text)
      replaceContent(next)
      setMessage('Content imported')
    } catch {
      setError('Could not import that file. Use a JSON backup from this admin.')
    }
  }

  async function onReset() {
    if (
      !window.confirm(
        'Reset all text and project structure to the original site defaults? Uploaded photos in this browser will be cleared.',
      )
    ) {
      return
    }
    await resetToDefaults()
    setMessage('Reset to defaults')
  }

  return (
    <>
      <header className="admin-top">
        <div>
          <p>Studio</p>
          <h1>Settings</h1>
        </div>
      </header>

      <section className="admin-panel">
        <h2>Admin password</h2>
        <p style={{ margin: '0 0 1rem', color: 'var(--admin-muted)', fontSize: '0.9rem' }}>
          Protects the dashboard on this device. Default password is{' '}
          <code style={{ fontFamily: 'var(--admin-mono)', color: 'var(--admin-accent)' }}>
            ekow2026
          </code>{' '}
          until you change it.
        </p>
        <div className="admin-grid-2">
          <label className="admin-field">
            <span>New password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="new-password"
            />
          </label>
          <label className="admin-field">
            <span>Confirm password</span>
            <input
              type="password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              autoComplete="new-password"
            />
          </label>
        </div>
        {error && <p className="admin-error" style={{ marginTop: '0.75rem' }}>{error}</p>}
        <div className="admin-actions">
          <button type="button" className="admin-btn" onClick={savePassword}>
            Update password
          </button>
        </div>
      </section>

      <section className="admin-panel">
        <h2>Backup & restore</h2>
        <p style={{ margin: '0 0 1rem', color: 'var(--admin-muted)', fontSize: '0.9rem' }}>
          Edits and uploads are stored in this browser. Export a JSON backup before clearing
          browser data, or when moving to another computer (photos uploaded here stay on this
          device).
        </p>
        <div className="admin-actions" style={{ marginTop: 0 }}>
          <button type="button" className="admin-btn" onClick={downloadBackup}>
            Download content backup
          </button>
          <button
            type="button"
            className="admin-btn admin-btn--ghost"
            onClick={() => fileRef.current?.click()}
          >
            Import content JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            hidden
            onChange={(e) => void onImport(e.target.files)}
          />
        </div>
      </section>

      <section className="admin-panel">
        <h2>Reset</h2>
        <p style={{ margin: '0 0 1rem', color: 'var(--admin-muted)', fontSize: '0.9rem' }}>
          Restore the original site copy and project folders shipped with the site.
        </p>
        <button type="button" className="admin-btn admin-btn--danger" onClick={() => void onReset()}>
          Reset to defaults
        </button>
      </section>

      {message && <div className="admin-toast">{message}</div>}
    </>
  )
}
