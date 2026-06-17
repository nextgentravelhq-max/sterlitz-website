import { Link } from 'react-router-dom'
import { FadeIn } from '../components/ui/FadeIn'
import { SectionTitle } from '../components/ui/SectionTitle'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import { timeline, team } from '../data/story'
import { brand } from '../data/brand'
import styles from './GeschichtePage.module.css'

export default function GeschichtePage() {
  return (
    <main className={styles.page}>
      <PageHero />
      <TimelineSection />
      <TeamSection />
      <ClosingSection />
    </main>
  )
}

/* ── Page Hero ─────────────────────────────────────────────────────── */
function PageHero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Unsere Geschichte</p>
          <h1 className={styles.heroTitle}>
            Über 30 Jahre.<br />
            <em>Immer dieselbe Seele.</em>
          </h1>
          <div className="divider" />
          <p className={styles.heroText}>
            Was {brand.foundedYear} als kleiner Treffpunkt im Wedding begann, ist heute ein Ort, der Generationen verbindet. Die Geschichte des Sterlitz ist die Geschichte einer Familie, eines Kiezes und echter Gastfreundschaft.
          </p>
        </FadeIn>
      </div>
      <div className={styles.heroImage}>
        <PlaceholderImage
          label="Historisches Bild – Sterlitz damals"
          height="100%"
          variant="historic"
          style={{ minHeight: 300 }}
        />
        <div className={styles.heroImageOverlay} />
      </div>
    </section>
  )
}

/* ── Timeline ──────────────────────────────────────────────────────── */
function TimelineSection() {
  return (
    <section className={`section ${styles.timelineSection}`}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Zeitlinie"
            title="Von den Anfängen bis heute"
          />
        </FadeIn>

        <div className={styles.timeline}>
          {timeline.map((entry, i) => (
            <FadeIn key={i} delay={i * 70}>
              <div className={`${styles.timelineEntry} ${i % 2 === 0 ? styles.timelineLeft : styles.timelineRight}`}>
                <div className={styles.timelineYear}>
                  <span>{entry.year}</span>
                </div>
                <div className={styles.timelineConnector}>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineLine} />
                </div>
                <div className={styles.timelineContent}>
                  {entry.imagePlaceholder && (
                    <PlaceholderImage
                      label={entry.imagePlaceholder}
                      height={160}
                      variant="historic"
                      style={{ borderRadius: 'var(--radius-md)', marginBottom: 16 }}
                    />
                  )}
                  <h3 className={styles.timelineTitle}>{entry.title}</h3>
                  <p className={styles.timelineText}>{entry.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Team ──────────────────────────────────────────────────────────── */
function TeamSection() {
  return (
    <section className={`section section--dark ${styles.teamSection}`}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Die Menschen hinter Sterlitz"
            title="Cem & Can"
            subtitle="Zwei Brüder führen weiter, was ihr Vater aufgebaut hat."
            align="center"
          />
        </FadeIn>

        <div className={styles.teamGrid}>
          {team.map((member, i) => (
            <FadeIn key={member.name} delay={i * 120}>
              <div className={styles.teamCard}>
                <PlaceholderImage
                  label={member.imagePlaceholder}
                  height={260}
                  variant="person"
                  style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
                />
                <div className={styles.teamCardBody}>
                  <h3 className={styles.teamName}>{member.name}</h3>
                  <p className={styles.teamRole}>{member.role}</p>
                  <div className="divider" />
                  <p className={styles.teamText}>{member.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={250}>
          <div className={styles.teamNote}>
            <div className={styles.teamNoteRule} aria-hidden="true" />
            <blockquote className={styles.teamQuote}>
              „Was unser Vater aufgebaut hat, tragen wir weiter – mit Herz, mit Respekt und mit dem Blick nach vorn."
            </blockquote>
            <p className={styles.teamQuoteAuthor}>— Cem & Can</p>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Closing Section ───────────────────────────────────────────────── */
function ClosingSection() {
  return (
    <section className={styles.closing}>
      <div className="container">
        <FadeIn>
          <div className={styles.closingInner}>
            <div className={styles.closingRule} aria-hidden="true" />
            <p className={styles.closingText}>
              Seit {brand.foundedYear} ein Ort für gute Gespräche, besondere Abende und die Menschen aus dem Kiez.
            </p>
            <Link to="/kontakt" className={`btn btn--outline ${styles.closingBtn}`}>
              Komm vorbei
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
