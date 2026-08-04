import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AdminContact } from './admin/AdminContact'
import { AdminContent } from './admin/AdminContent'
import { AdminLayout } from './admin/AdminLayout'
import { AdminLogin } from './admin/AdminLogin'
import { AdminOverview } from './admin/AdminOverview'
import { AdminProjectEdit } from './admin/AdminProjectEdit'
import { AdminProjects } from './admin/AdminProjects'
import { AdminSettings } from './admin/AdminSettings'
import { Layout } from './components/Layout'
import { ContentProvider } from './content/ContentProvider'
import { AboutPage } from './pages/AboutPage'
import { CommunityPage } from './pages/CommunityPage'
import { ContactPage } from './pages/ContactPage'
import { HomePage } from './pages/HomePage'
import { PortfolioPage } from './pages/PortfolioPage'
import './App.css'

function App() {
  return (
    <ContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<AdminOverview />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="projects/:projectId" element={<AdminProjectEdit />} />
            <Route path="content" element={<AdminContent />} />
            <Route path="contact" element={<AdminContact />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          <Route element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="portfolio" element={<PortfolioPage />} />
            <Route path="community-projects" element={<CommunityPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ContentProvider>
  )
}

export default App
