import { useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { useScrollLock } from '../hooks/useScrollLock'
import { Footer } from './Footer'
import { Header } from './Header'

export function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileNav, setMobileNav] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useScrollLock(menuOpen && mobileNav)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1024px)')
    const sync = () => {
      setMobileNav(mq.matches)
      if (!mq.matches) setMenuOpen(false)
    }
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    document.body.dataset.page = isHome ? 'home' : 'inner'
    return () => {
      delete document.body.dataset.page
    }
  }, [isHome])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname])

  return (
    <div className="site">
      <Header menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((open) => !open)} />
      <main key={location.pathname} className={`page-enter${isHome ? ' home-page' : ''}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
