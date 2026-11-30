import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { ROUTES, SITE } from '@/data/portfolio'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { HomePage } from '@/pages/HomePage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { StartProjectPage } from '@/pages/StartProjectPage'
import { WorkPage } from '@/pages/WorkPage'

function RouteSynchronizer() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const matchedRoute = ROUTES.find((route) => route.path === pathname)
    const nextTitle = matchedRoute?.title ?? 'Page Not Found | PHENY — Wasswa Stephen'
    document.title = nextTitle

    const metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription && matchedRoute) {
      metaDescription.setAttribute('content', matchedRoute.description)
    }

    const ogUrl = document.querySelector('meta[property="og:url"]')
    if (ogUrl) {
      ogUrl.setAttribute('content', `${SITE.siteUrl}${matchedRoute ? matchedRoute.path : pathname}`)
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <RouteSynchronizer />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/start-project" element={<StartProjectPage />} />

        {/* Backward-compatible redirects for legacy .html bookmarks */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/about.html" element={<Navigate to="/about" replace />} />
        <Route path="/services.html" element={<Navigate to="/services" replace />} />
        <Route path="/work.html" element={<Navigate to="/work" replace />} />
        <Route path="/contact.html" element={<Navigate to="/contact" replace />} />
        <Route path="/start-project.html" element={<Navigate to="/start-project" replace />} />

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
