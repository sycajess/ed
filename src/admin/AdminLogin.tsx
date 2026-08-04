import { useState, type FormEvent } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { isAdminAuthenticated, setAdminAuthenticated } from './auth'
import './admin.css'

export function AdminLogin() {
  const { content } = useContent()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (isAdminAuthenticated()) {
    return <Navigate to="/admin" replace />
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (password === content.adminPassword) {
      setAdminAuthenticated(true)
      navigate('/admin', { replace: true })
      return
    }
    setError('Wrong password. Try again.')
  }

  return (
    <div className="admin-root">
      <div className="admin-login">
        <aside className="admin-login__visual" aria-hidden="true">
          <div className="admin-login__visual-copy">
            <p>Content studio</p>
            <h2>{content.siteMeta.name}</h2>
          </div>
        </aside>
        <div className="admin-login__panel">
          <div className="admin-login__card">
            <p className="admin-login__eyebrow">Private access</p>
            <h1>Welcome back</h1>
            <p>
              Manage photos, project folders, and site copy for {content.siteMeta.name} — all in one
              place.
            </p>
            <form onSubmit={onSubmit}>
              <label className="admin-field">
                <span>Password</span>
                <input
                  type="password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setError('')
                  }}
                  placeholder="Enter studio password"
                  autoFocus
                />
              </label>
              {error && <p className="admin-error">{error}</p>}
              <button type="submit" className="admin-btn">
                Enter dashboard
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
