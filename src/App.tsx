import { BrowserRouter, Routes, Route, useLocation, Link } from 'react-router-dom'
import { useEffect, lazy, Suspense } from 'react'
import { Header } from './components/layout/Header'
import { Footer } from './components/layout/Footer'

const HomePage = lazy(() => import('./pages/HomePage'))
const GeschichtePage = lazy(() => import('./pages/GeschichtePage'))
const KonzeptPage = lazy(() => import('./pages/KonzeptPage'))
const KartePage = lazy(() => import('./pages/KartePage'))
const ErlebenPage = lazy(() => import('./pages/ErlebenPage'))
const GalleriePage = lazy(() => import('./pages/GalleriePage'))
const KontaktPage = lazy(() => import('./pages/KontaktPage'))
const ImpressumPage = lazy(() => import('./pages/ImpressumPage'))
const DatenschutzPage = lazy(() => import('./pages/DatenschutzPage'))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function PageLoader() {
  return (
    <div
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-dim)',
        fontFamily: 'var(--font-body)',
        fontSize: '0.8rem',
        letterSpacing: '0.15em',
        textTransform: 'uppercase',
      }}
    >
      Lädt…
    </div>
  )
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/geschichte" element={<GeschichtePage />} />
          <Route path="/konzept" element={<KonzeptPage />} />
          <Route path="/karte" element={<KartePage />} />
          <Route path="/erleben" element={<ErlebenPage />} />
          <Route path="/galerie" element={<GalleriePage />} />
          <Route path="/kontakt" element={<KontaktPage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="/datenschutz" element={<DatenschutzPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

function NotFound() {
  return (
    <main
      style={{
        minHeight: '70vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 16,
        paddingTop: 96,
        textAlign: 'center',
      }}
    >
      <p style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(4rem, 12vw, 8rem)', color: 'var(--text-dim)', lineHeight: 1 }}>
        404
      </p>
      <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, color: 'var(--text-primary)' }}>
        Diese Seite gibt es nicht.
      </h1>
      <p style={{ color: 'var(--text-secondary)' }}>
        Aber das Sterlitz schon – komm einfach vorbei.
      </p>
      <Link to="/" className="btn btn--outline" style={{ marginTop: 16 }}>
        Zurück zur Startseite
      </Link>
    </main>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  )
}
