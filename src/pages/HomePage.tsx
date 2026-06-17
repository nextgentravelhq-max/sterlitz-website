import { Link } from 'react-router-dom'
import { FadeIn } from '../components/ui/FadeIn'
import { SectionTitle } from '../components/ui/SectionTitle'
import { StarRating } from '../components/ui/StarRating'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import { brand } from '../data/brand'
import { reviewSummary, reviews } from '../data/reviews'
import { openingHours } from '../data/openingHours'
import { contact } from '../data/contact'
import styles from './HomePage.module.css'

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <OwnersTeaser />
      <ConceptCards />
      <TwoAtmospheres />
      <ReviewsTeaser />
      <ContactTeaser />
    </main>
  )
}

/* ── Hero ─────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className={styles.hero} aria-label="Startbild">
      {/* Background placeholder */}
      <div className={styles.heroBg} aria-hidden="true">
        <div className={styles.heroBgGradient} />
        <div className={styles.heroBgNoise} />
      </div>

      <div className={`container ${styles.heroContent}`}>
        <div className={styles.heroInner}>
          <FadeIn delay={100} direction="none">
            <p className={styles.heroLabel}>Berlin-Wedding · Seit {brand.foundedYear}</p>
          </FadeIn>

          {/* Desktop: big brand name + tagline — hidden on mobile */}
          <FadeIn delay={250} direction="none" className={styles.heroTitleBlock}>
            <h1 className={styles.heroTitle}>
              {brand.name}
            </h1>
            <p className={styles.heroTagline}>{brand.tagline}</p>
          </FadeIn>

          <FadeIn delay={450} direction="none">
            <p className={styles.heroSlogan}>{brand.slogan}</p>
          </FadeIn>

          {/* Mobile-only tagline: shown after slogan when big title is hidden */}
          <FadeIn delay={530} direction="none" className={styles.heroTaglineMobileWrap}>
            <p className={styles.heroTaglineMobile}>{brand.tagline}</p>
          </FadeIn>

          <FadeIn delay={620} direction="none">
            <div className={styles.heroCtas}>
              <Link to="/karte" className="btn btn--primary">
                Unsere Karte entdecken
              </Link>
              <Link to="/geschichte" className={`btn btn--outline ${styles.heroCtaSecondary}`}>
                Unsere Geschichte
              </Link>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className={styles.heroScroll} aria-hidden="true">
        <span />
      </div>
    </section>
  )
}

/* ── Owners Teaser ────────────────────────────────────────────────── */
function OwnersTeaser() {
  return (
    <section className={`section ${styles.owners}`}>
      <div className="container">
        <FadeIn>
          <div className={styles.ownersInner}>
            <div className={styles.ownersText}>
              <p className="section-label">Cem & Can</p>
              <h2 className={styles.ownersHeading}>
                Täglich persönlich.<br />
                <em>Täglich für euch da.</em>
              </h2>
              <div className="divider" />
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.85, maxWidth: 520 }}>
                {brand.owners.description}
              </p>
              <Link to="/geschichte" className="btn btn--outline" style={{ marginTop: 28 }}>
                Die Geschichte kennenlernen
              </Link>
            </div>
            <div className={styles.ownersImages}>
              <PlaceholderImage label="Cem & Can hinter der Theke" height={420} variant="person" style={{ borderRadius: 'var(--radius-md)' }} />
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Concept Cards ────────────────────────────────────────────────── */
const conceptItems = [
  {
    id: 'cafe',
    label: 'Café',
    icon: '☕',
    headline: 'Beginne deinen Tag bei uns.',
    text: 'Frisch gebrühter Kaffee, warme Getränke, ein ruhiger Moment. Das Sterlitz ist auch am Nachmittag ein Ort zum Ankommen – bevor die Abendstimmung einsetzt.',
    link: '/konzept',
    variant: 'food' as const,
  },
  {
    id: 'bar',
    label: 'Bar',
    icon: '🥃',
    headline: 'Die Seele des Hauses.',
    text: 'Hinter der schwarzen Theke entstehen Drinks, die man nicht vergisst. Klassiker und Neuinterpretationen, gemischt mit echter Leidenschaft.',
    link: '/konzept',
    variant: 'bar' as const,
  },
  {
    id: 'bistro',
    label: 'Bistro',
    icon: '🍝',
    headline: 'Essen, das Abende trägt.',
    text: 'Pasta, Flammkuchen und wechselnde Speisen – einfach gut, frisch und ehrlich. Kein Schnickschnack, nur Geschmack.',
    link: '/karte',
    variant: 'food' as const,
  },
]

function ConceptCards() {
  return (
    <section className={`section section--dark ${styles.concept}`}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Was uns ausmacht"
            title="Café · Bar · Bistro"
            subtitle="Drei Konzepte unter einem Dach – eine Seele. Je nach Stimmung und Tageszeit findest du bei uns genau das Richtige."
            align="center"
          />
        </FadeIn>

        <div className={styles.conceptGrid}>
          {conceptItems.map((item, i) => (
            <FadeIn key={item.id} delay={i * 120}>
              <Link to={item.link} className={`card ${styles.conceptCard}`}>
                <PlaceholderImage height={220} variant={item.variant} label={`Bild: ${item.label}`} />
                <div className={styles.conceptCardBody}>
                  <div className={styles.conceptCardIcon}>{item.icon}</div>
                  <p className="section-label" style={{ marginBottom: 8 }}>{item.label}</p>
                  <h3 className={styles.conceptCardTitle}>{item.headline}</h3>
                  <p style={{ fontSize: '0.875rem', lineHeight: 1.75, color: 'var(--text-secondary)' }}>
                    {item.text}
                  </p>
                  <span className={styles.conceptCardLink}>Mehr erfahren →</span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Two Atmospheres ──────────────────────────────────────────────── */
function TwoAtmospheres() {
  return (
    <section className={`section ${styles.atmospheres}`}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Ein Ort"
            title="Zwei Atmosphären."
            subtitle="Das Sterlitz bietet zwei Bereiche – jeder mit eigenem Charakter, beide mit dem gleichen Gastgefühl."
          />
        </FadeIn>

        <div className={styles.atmospheresGrid}>
          <FadeIn delay={100}>
            <div className={styles.atmosphereCard}>
              <div className={styles.atmosphereTop}>
                <PlaceholderImage height={280} variant="lounge" label="Nichtraucherbereich – Lounge & Bar" style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }} />
              </div>
              <div className={styles.atmosphereBody}>
                <div className={styles.atmosphereBadge}>Vorne</div>
                <h3>Nichtraucherbereich</h3>
                <div className="divider" />
                <p>Bar, Sitzgruppen und Bistro-Atmosphäre. Helles Licht, weiße Möbel, Gespräche und ein gutes Getränk. Der ideale Ort, um anzukommen.</p>
                <ul className={styles.atmosphereFeatures}>
                  <li>Moderne Bar-Theke</li>
                  <li>Lounge-Sitzgruppen</li>
                  <li>Bistro-Atmosphäre</li>
                  <li>Für Gespräche & Essen</li>
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className={styles.atmosphereCard}>
              <div className={styles.atmosphereTop}>
                <PlaceholderImage height={280} variant="bar" label="Raucherbereich – Billard & Dart" style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }} />
              </div>
              <div className={styles.atmosphereBody}>
                <div className={`${styles.atmosphereBadge} ${styles.atmosphereBadgeGold}`}>Hinten</div>
                <h3>Separater Raucherbereich</h3>
                <div className="divider" />
                <p>Für Spieler, Nachteulen und alle, die den Abend etwas länger machen wollen. Billard, Dart und die richtige Musik.</p>
                <ul className={styles.atmosphereFeatures}>
                  <li>Billardtisch</li>
                  <li>Steel-Dart</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>

        <FadeIn delay={300}>
          <div style={{ textAlign: 'center', marginTop: 40 }}>
            <Link to="/erleben" className="btn btn--outline">
              Alle Aktivitäten entdecken
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Reviews Teaser ───────────────────────────────────────────────── */
function ReviewsTeaser() {
  const featured = reviews.filter((r) => r.featured).slice(0, 3)

  return (
    <section className={`section section--card ${styles.reviewsSection}`}>
      <div className="container">
        <FadeIn>
          <div className={styles.reviewsHeader}>
            <div>
              <p className="section-label">Bewertungen</p>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: 'clamp(1.6rem, 3.5vw, 2.6rem)' }}>
                Was unsere Gäste sagen
              </h2>
            </div>
            <div className={styles.reviewsSummary}>
              <div className={styles.reviewsScore}>
                <span className={styles.reviewsNumber}>{reviewSummary.averageRating}</span>
                <div>
                  <StarRating rating={reviewSummary.averageRating} size={20} />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: 4 }}>
                    {reviewSummary.totalCount} Bewertungen auf Google
                  </p>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        <div className={styles.reviewsGrid}>
          {featured.map((review, i) => (
            <FadeIn key={review.id} delay={i * 100}>
              <div className={styles.reviewCard}>
                <StarRating rating={review.rating} />
                <p className={styles.reviewText}>&ldquo;{review.text}&rdquo;</p>
                <p className={styles.reviewAuthor}>— {review.author}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        {reviewSummary.profileUrl && (
          <FadeIn delay={200}>
            <div style={{ textAlign: 'center', marginTop: 40 }}>
              <a
                href={reviewSummary.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                Alle Bewertungen auf Google
              </a>
            </div>
          </FadeIn>
        )}
      </div>
    </section>
  )
}

/* ── Contact Teaser ───────────────────────────────────────────────── */
function ContactTeaser() {
  const todayIndex = (() => {
    const d = new Date().getDay()
    const map: Record<number, number> = { 1: 0, 2: 1, 3: 2, 4: 3, 5: 4, 6: 5, 0: 6 }
    return map[d]
  })()
  const today = openingHours[todayIndex]

  return (
    <section className={`section ${styles.contactTeaser}`}>
      <div className="container">
        <div className={styles.contactTeaserInner}>
          <FadeIn direction="right">
            <div className={styles.contactTeaserText}>
              <p className="section-label">Besuch uns</p>
              <h2>Komm einfach vorbei.</h2>
              <div className="divider" />
              <address style={{ fontStyle: 'normal' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                  {contact.address.street} {contact.address.houseNumber}
                </p>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.05rem' }}>
                  {contact.address.zip} {contact.address.city} · {contact.address.district}
                </p>
              </address>
              {today && (
                <div className={styles.todayHours}>
                  <span className={styles.todayLabel}>Heute ({today.day}):</span>
                  <span className={styles.todayTime} style={{ color: today.hours ? 'var(--olive)' : 'var(--text-dim)' }}>
                    {today.hours ?? 'Geschlossen'}
                  </span>
                </div>
              )}
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 28 }}>
                <Link to="/kontakt" className="btn btn--primary">
                  Kontakt & Anfahrt
                </Link>
                <a href={`tel:${contact.landline.replace(/\s/g, '')}`} className="btn btn--outline">
                  Anrufen
                </a>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={150}>
            <div className={styles.contactTeaserHours}>
              <p className="section-label" style={{ marginBottom: 20 }}>Öffnungszeiten</p>
              <ul className={styles.hoursList}>
                {openingHours.map((entry, i) => (
                  <li
                    key={entry.day}
                    className={`${styles.hoursRow} ${i === todayIndex ? styles.hoursRowToday : ''}`}
                  >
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
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
