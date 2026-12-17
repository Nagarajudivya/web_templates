import { Component, Suspense, lazy, useEffect } from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import StudioHomePage from './studio/StudioHomePage.jsx'
import GalleryPage from './gallery/GalleryPage.jsx'
import CategoryGalleryPage from './gallery/pages/CategoryGalleryPage.jsx'
import TemplatePreviewPage from './gallery/pages/TemplatePreviewPage.jsx'
import ContactPage from './gallery/pages/ContactPage.jsx'
import LoginPage from './gallery/pages/LoginPage.jsx'
import { AuthProvider } from './shared/context/AuthContext.jsx'
import templates from './templates/registry.js'

const DepartmentSiteRoute = lazy(() => import('./templates/department/DepartmentSiteRoute.jsx'))

class AppErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, message: '' }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message || 'Unexpected rendering error' }
  }

  componentDidUpdate(prevProps) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, message: '' })
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <main style={{ maxWidth: '640px', margin: '4rem auto', padding: '0 1rem', textAlign: 'center' }}>
          <h1>Something went wrong</h1>
          <p style={{ color: '#4b5563', marginBottom: '1.5rem' }}>{this.state.message}</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                border: '1px solid #0b6e78',
                background: '#ffffff',
                color: '#0b6e78',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              Retry Page
            </button>
            <a
              href="/"
              style={{
                display: 'inline-block',
                padding: '0.75rem 1.25rem',
                borderRadius: '8px',
                background: '#0b6e78',
                color: '#ffffff',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              Reload Studio
            </a>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}

function NotFoundPage() {
  return (
    <main style={{ maxWidth: '640px', margin: '4rem auto', padding: '0 1rem', textAlign: 'center' }}>
      <h1>Page not found</h1>
      <p style={{ color: '#4b5563', marginBottom: '1.5rem' }}>
        The template or page you requested does not exist yet.
      </p>
      <Link
        to="/"
        style={{
          display: 'inline-block',
          padding: '0.75rem 1.25rem',
          borderRadius: '8px',
          background: '#0b6e78',
          color: '#ffffff',
          fontWeight: 600,
          textDecoration: 'none',
        }}
      >
        Back to LocalCraft Studio
      </Link>
    </main>
  )
}

function AppRoutes() {
  const { pathname } = useLocation()
  const availableTemplates = templates.filter(
    (template) => template.status === 'available' && template.component && template.path,
  )

  return (
    <AppErrorBoundary resetKey={pathname}>
      {/* Suspense shows the fallback while a lazy template or 3D canvas is loading */}
      <Suspense fallback={<p style={{ padding: '2rem', color: '#e2e8f0' }}>Loading…</p>}>
        <ScrollManager />
        <Routes>
          <Route path="/" element={<StudioHomePage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/categories/:categorySlug" element={<CategoryGalleryPage />} />
          <Route path="/sites/:deptSlug" element={<DepartmentSiteRoute />} />
          <Route path="/templates/:slug" element={<TemplatePreviewPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/login" element={<LoginPage />} />
          {availableTemplates.map((template) => (
            <Route
              key={template.path}
              path={template.path}
              element={<template.component />}
            />
          ))}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </AppErrorBoundary>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}
