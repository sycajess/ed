import { useState, type ReactNode } from 'react'
import { Link, NavLink, Navigate, Outlet, useNavigate } from 'react-router-dom'
import { useContent } from '../content/ContentProvider'
import { isAdminAuthenticated, setAdminAuthenticated } from './auth'
import './admin.css'

const links: { to: string; label: string; end?: boolean; icon: ReactNode }[] = [
  {
    to: '/admin',
    label: 'Overview',
    end: true,
    icon: (
      <svg className="admin-nav__icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 10.5L12 4l8 6.5V20a1 1 0 01-1 1h-5v-6H10v6H5a1 1 0 01-1-1v-9.5z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/admin/projects',
    label: 'Projects & photos',
    icon: (
      <svg className="admin-nav__icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="11" r="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M3 16l5-4 3 2 4-4 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/admin/content',
    label: 'Site text',
    icon: (
      <svg className="admin-nav__icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M5 6h14M5 12h10M5 18h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    to: '/admin/contact',
    label: 'Contact & social',
    icon: (
      <svg className="admin-nav__icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path d="M4 6h16v12H4V6zm0 0l8 7 8-7" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    to: '/admin/settings',
    label: 'Settings',
    icon: (
      <svg className="admin-nav__icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

export function AdminLayout() {
  const { content } = useContent()
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const initials = content.siteMeta.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  if (!isAdminAuthenticated()) {
    return <Navigate to="/admin/login" replace />
  }

  function logout() {
    setAdminAuthenticated(false)
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="admin-root">
      {menuOpen && (
        <button
          type="button"
          className="admin-backdrop"
          aria-label="Close menu"
          onClick={() => setMenuOpen(false)}
        />
      )}
      <div className="admin-shell">
        <aside className={`admin-sidebar${menuOpen ? ' is-open' : ''}`}>
          <div className="admin-sidebar__brand">
            <span className="admin-sidebar__mark">{initials}</span>
            <div>
              <strong>{content.siteMeta.name}</strong>
              <span>Content studio</span>
            </div>
          </div>
          <nav className="admin-nav" aria-label="Admin">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMenuOpen(false)}
              >
                {link.icon}
                {link.label}
              </NavLink>
            ))}
          </nav>
          <div className="admin-sidebar__foot">
            <Link to="/" target="_blank" rel="noreferrer">
              View live site ↗
            </Link>
            <button type="button" onClick={logout}>
              Sign out
            </button>
          </div>
        </aside>

        <div className="admin-main">
          <button
            type="button"
            className="admin-btn admin-btn--ghost admin-btn--sm admin-mobile-toggle"
            onClick={() => setMenuOpen(true)}
          >
            Menu
          </button>
          <Outlet />
        </div>
      </div>
    </div>
  )
}
