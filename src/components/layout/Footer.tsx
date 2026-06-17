import { Link } from 'react-router-dom'
import styles from './Footer.module.css'
import { brand } from '../../data/brand'
import { contact } from '../../data/contact'
import { openingHours } from '../../data/openingHours'

const navLinks = [
  { to: '/', label: 'Start' },
  { to: '/geschichte', label: 'Geschichte' },
  { to: '/konzept', label: 'Café · Bar · Bistro' },
  { to: '/karte', label: 'Speisekarte' },
  { to: '/erleben', label: 'Erleben' },
  { to: '/galerie', label: 'Galerie' },
  { to: '/kontakt', label: 'Kontakt' },
]

const legalLinks = [
  { to: '/impressum', label: 'Impressum' },
  { to: '/datenschutz', label: 'Datenschutz' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.top}`}>
        {/* Brand */}
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoName}>{brand.name}</span>
            <span className={styles.logoTagline}>{brand.tagline}</span>
          </Link>
          <p className={styles.brandText}>{brand.shortDescription}</p>
          <p className={styles.founded}>Seit {brand.foundedYear} · {brand.location}</p>
          {contact.instagram && (
            <a
              href={`https://instagram.com/${contact.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.instagram}
              aria-label="Instagram"
            >
              <InstagramIcon />
              @{contact.instagram}
            </a>
          )}
        </div>

        {/* Navigation */}
        <div className={styles.navCol}>
          <h4 className={styles.colTitle}>Navigation</h4>
          <ul className={styles.linkList}>
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={styles.footerLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Öffnungszeiten */}
        <div className={styles.hoursCol}>
          <h4 className={styles.colTitle}>Öffnungszeiten</h4>
          <ul className={styles.hoursList}>
            {openingHours.map((entry) => (
              <li key={entry.day} className={styles.hoursRow}>
                <span className={styles.hoursDay}>{entry.day}</span>
                <span
                  className={styles.hoursTime}
                  style={{ color: entry.hours ? 'var(--text-secondary)' : 'var(--text-dim)' }}
                >
                  {entry.hours ?? 'Geschlossen'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Kontakt */}
        <div className={styles.contactCol}>
          <h4 className={styles.colTitle}>Kontakt</h4>
          <address className={styles.address}>
            <p>{contact.address.street} {contact.address.houseNumber}</p>
            <p>{contact.address.zip} {contact.address.city}, {contact.address.district}</p>
          </address>
          <div className={styles.contactLinks}>
            <a href={`tel:${contact.landline.replace(/\s/g, '')}`} className={styles.contactLink}>
              <PhoneIcon />
              {contact.landline}
            </a>
            {contact.mobilePhone && (
              <a href={`tel:${contact.mobilePhone.replace(/\s/g, '')}`} className={styles.contactLink}>
                <MobileIcon />
                {contact.mobilePhone}
              </a>
            )}
            {contact.email && (
              <a href={`mailto:${contact.email}`} className={styles.contactLink}>
                <MailIcon />
                {contact.email}
              </a>
            )}
          </div>
          <Link to="/kontakt" className={`btn btn--outline ${styles.contactBtn}`}>
            Anfahrt & Kontakt
          </Link>
        </div>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p className={styles.copyright}>
          © {year} {brand.name} – {brand.location}. Alle Rechte vorbehalten.
        </p>
        <div className={styles.legalLinks}>
          {legalLinks.map((l) => (
            <Link key={l.to} to={l.to} className={styles.legalLink}>
              {l.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  )
}

function PhoneIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.65 12 19.79 19.79 0 0 1 1.58 3.41 2 2 0 0 1 3.55 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6.06 6.06l1.61-1.61a2 2 0 0 1 2.11-.45c.908.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function MobileIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="22,6 12,13 2,6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
