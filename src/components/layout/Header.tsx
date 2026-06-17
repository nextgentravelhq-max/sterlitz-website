import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import styles from './Header.module.css'
import { brand } from '../../data/brand'

const navLinks = [
  { to: '/', label: 'Start' },
  { to: '/geschichte', label: 'Geschichte' },
  { to: '/konzept', label: 'Café · Bar · Bistro' },
  { to: '/karte', label: 'Karte' },
  { to: '/erleben', label: 'Erleben' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/kontakt', label: 'Kontakt' },
]

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <>
      {/* ── Main Header ─────────────────────────────────────── */}
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
        <div className={`container ${styles.inner}`}>
          <Link to="/" className={styles.logo} aria-label="Sterlitz – Startseite">
            <span className={styles.logoName}>{brand.name}</span>
            <span className={styles.logoTagline}>{brand.tagline}</span>
          </Link>

          <nav className={styles.nav} aria-label="Hauptnavigation">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `${styles.navLink} ${isActive ? styles.navLinkActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/karte" className={`btn btn--outline ${styles.ctaBtn}`}>
            Zur Karte
          </Link>
        </div>
      </header>

      {/* ── Burger – outside <header> so it sits above overlay/drawer ── */}
      <button
        className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ''}`}
        onClick={() => setMenuOpen((v) => !v)}
        aria-label={menuOpen ? 'Menü schließen' : 'Menü öffnen'}
        aria-expanded={menuOpen}
        aria-controls="mobile-nav"
      >
        <span />
        <span />
        <span />
      </button>

      {/* ── Mobile Overlay ──────────────────────────────────── */}
      <div
        className={`${styles.mobileOverlay} ${menuOpen ? styles.mobileOverlayOpen : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden="true"
      />

      {/* ── Mobile Drawer ───────────────────────────────────── */}
      <nav
        id="mobile-nav"
        className={`${styles.mobileMenu} ${menuOpen ? styles.mobileMenuOpen : ''}`}
        aria-label="Mobile Navigation"
        aria-hidden={!menuOpen}
      >
        <div className={styles.mobileMenuHeader}>
          <Link to="/" className={styles.mobileMenuLogo} onClick={() => setMenuOpen(false)}>
            <span className={styles.mobileMenuLogoName}>{brand.name}</span>
            <span className={styles.mobileMenuLogoTagline}>{brand.tagline}</span>
          </Link>
        </div>

        <ul className={styles.mobileLinks}>
          {navLinks.map((link, i) => (
            <li key={link.to} style={{ transitionDelay: `${i * 40 + 80}ms` }}>
              <NavLink
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`
                }
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className={styles.mobileFooter}>
          <Link
            to="/karte"
            className="btn btn--primary"
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => setMenuOpen(false)}
          >
            Speisekarte ansehen
          </Link>
        </div>
      </nav>
    </>
  )
}
