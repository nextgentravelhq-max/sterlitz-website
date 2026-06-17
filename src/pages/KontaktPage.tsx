import { FadeIn } from '../components/ui/FadeIn'
import { SectionTitle } from '../components/ui/SectionTitle'
import { contact } from '../data/contact'
import { openingHours } from '../data/openingHours'
import styles from './KontaktPage.module.css'

export default function KontaktPage() {
  return (
    <main className={styles.page}>
      <PageHero />
      <ContactGrid />
      <MapSection />
    </main>
  )
}

function PageHero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Wir freuen uns auf euch</p>
          <h1 className={styles.heroTitle}>Komm einfach vorbei.</h1>
          <div className="divider" />
          <p className={styles.heroText}>
            Das Sterlitz liegt mitten in Berlin-Wedding, direkt an der Seestraße. Einfach vorbeikommen – wir sind da.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

function ContactGrid() {
  return (
    <section className="section">
      <div className="container">
        <div className={styles.grid}>
          {/* Address & Contact */}
          <FadeIn direction="right" className={styles.infoCard}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Adresse & Kontakt</h2>
              <div className="divider" />

              <address className={styles.addressBlock}>
                <div className={styles.infoRow}>
                  <LocationIcon />
                  <div>
                    <p className={styles.infoMain}>
                      {contact.address.street} {contact.address.houseNumber}
                    </p>
                    <p className={styles.infoSub}>
                      {contact.address.zip} {contact.address.city} · {contact.address.district}
                    </p>
                  </div>
                </div>
              </address>

              <div className={styles.contactList}>
                <a
                  href={`tel:${contact.landline.replace(/\s/g, '')}`}
                  className={styles.contactRow}
                >
                  <PhoneIcon />
                  <div>
                    <p className={styles.contactLabel}>Telefon</p>
                    <p className={styles.contactValue}>{contact.landline}</p>
                  </div>
                </a>

                {contact.mobilePhone && (
                  <a
                    href={`tel:${contact.mobilePhone.replace(/\s/g, '')}`}
                    className={styles.contactRow}
                  >
                    <MobileIcon />
                    <div>
                      <p className={styles.contactLabel}>Mobil</p>
                      <p className={styles.contactValue}>{contact.mobilePhone}</p>
                    </div>
                  </a>
                )}

                {contact.email && (
                  <a href={`mailto:${contact.email}`} className={styles.contactRow}>
                    <MailIcon />
                    <div>
                      <p className={styles.contactLabel}>E-Mail</p>
                      <p className={styles.contactValue}>{contact.email}</p>
                    </div>
                  </a>
                )}

                {contact.instagram && (
                  <a
                    href={`https://instagram.com/${contact.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactRow}
                  >
                    <InstagramIcon />
                    <div>
                      <p className={styles.contactLabel}>Instagram</p>
                      <p className={styles.contactValue}>@{contact.instagram}</p>
                    </div>
                  </a>
                )}
              </div>

              {contact.googleMapsUrl && (
                <a
                  href={contact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn btn--outline ${styles.mapsBtn}`}
                >
                  <MapPinIcon />
                  Route in Google Maps
                </a>
              )}
            </div>
          </FadeIn>

          {/* Opening Hours */}
          <FadeIn direction="left" delay={100} className={styles.infoCard}>
            <div className={styles.card}>
              <h2 className={styles.cardTitle}>Öffnungszeiten</h2>
              <div className="divider" />
              <ul className={styles.hoursList}>
                {openingHours.map((entry, i) => {
                  const dayIndex = new Date().getDay()
                  const map: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 }
                  const todayIndex = map[dayIndex]
                  const isToday = i === todayIndex
                  return (
                    <li
                      key={entry.day}
                      className={`${styles.hoursRow} ${isToday ? styles.hoursRowToday : ''}`}
                    >
                      <span className={styles.hoursDay}>
                        {entry.day}
                        {isToday && <span className={styles.todayBadge}>Heute</span>}
                      </span>
                      <span
                        className={styles.hoursTime}
                        style={{ color: entry.hours ? 'var(--text-secondary)' : 'var(--text-dim)' }}
                      >
                        {entry.hours ?? 'Geschlossen'}
                      </span>
                    </li>
                  )
                })}
              </ul>
              <p className={styles.hoursNote}>
                Abweichende Öffnungszeiten an Feiertagen möglich. Bei Unsicherheit einfach anrufen.
              </p>
            </div>
          </FadeIn>

          {/* How to Find Us */}
          <FadeIn className={styles.infoCardFull}>
            <div className={`${styles.card} ${styles.cardWide}`}>
              <h2 className={styles.cardTitle}>Anfahrt</h2>
              <div className="divider" />
              <div className={styles.anfahrtGrid}>
                <div className={styles.anfahrtItem}>
                  <div className={styles.anfahrtIcon}>🚇</div>
                  <div>
                    <p className={styles.anfahrtTitle}>U-Bahn</p>
                    <p className={styles.anfahrtDesc}>
                      U6 – Seestraße (direkte Nähe).<br />
                      U9 – Leopoldplatz (kurzer Fußweg).
                    </p>
                  </div>
                </div>
                <div className={styles.anfahrtItem}>
                  <div className={styles.anfahrtIcon}>🚌</div>
                  <div>
                    <p className={styles.anfahrtTitle}>Bus</p>
                    <p className={styles.anfahrtDesc}>
                      Mehrere Buslinien entlang der Seestraße.<br />
                      Haltestelle direkt in der Nähe.
                    </p>
                  </div>
                </div>
                <div className={styles.anfahrtItem}>
                  <div className={styles.anfahrtIcon}>🚲</div>
                  <div>
                    <p className={styles.anfahrtTitle}>Fahrrad</p>
                    <p className={styles.anfahrtDesc}>
                      Fahrradständer vorhanden.<br />
                      Gut erreichbar über die Seestraße.
                    </p>
                  </div>
                </div>
                <div className={styles.anfahrtItem}>
                  <div className={styles.anfahrtIcon}>🚗</div>
                  <div>
                    <p className={styles.anfahrtTitle}>Auto</p>
                    <p className={styles.anfahrtDesc}>
                      Parkmöglichkeiten in der Umgebung.<br />
                      Parkausweis nicht erforderlich.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function MapSection() {
  return (
    <section className={styles.mapSection}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Karte"
            title="So findet ihr uns."
          />
        </FadeIn>
        <FadeIn delay={100}>
          <div className={styles.mapPlaceholder}>
            {contact.googleMapsEmbedUrl ? (
              <iframe
                src={contact.googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: 'var(--radius-md)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Sterlitz auf Google Maps"
              />
            ) : (
              <div className={styles.mapFallback}>
                <MapPinIcon />
                <p>Seestraße, Berlin-Wedding</p>
                {contact.googleMapsUrl && (
                  <a
                    href={contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline"
                    style={{ marginTop: 16 }}
                  >
                    Auf Google Maps öffnen
                  </a>
                )}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Inline SVG Icons ─────────────────────────────────────────────── */
function LocationIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, color: 'var(--olive)', marginTop: 2 }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}

function PhoneIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, color: 'var(--olive)' }}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.65 12 19.79 19.79 0 0 1 1.58 3.41 2 2 0 0 1 3.55 1.22h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.73a16 16 0 0 0 6.06 6.06l1.61-1.61a2 2 0 0 1 2.11-.45c.908.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  )
}

function MobileIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, color: 'var(--olive)' }}>
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 18h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, color: 'var(--olive)' }}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" />
      <polyline points="22,6 12,13 2,6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, color: 'var(--olive)' }}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
