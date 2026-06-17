import { Link } from 'react-router-dom'
import { FadeIn } from '../components/ui/FadeIn'
import { SectionTitle } from '../components/ui/SectionTitle'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import { events } from '../data/events'
import styles from './ErlebenPage.module.css'

export default function ErlebenPage() {
  return (
    <main className={styles.page}>
      <PageHero />
      <TwoZonesSection />
      <ActivitiesSection />
      <SportsSection />
      <EventsSection />
      <PrivateEventsSection />
    </main>
  )
}

function PageHero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Mehr als nur Drinks</p>
          <h1 className={styles.heroTitle}>
            Erleben.<br />
            <em>Spielen. Feiern.</em>
          </h1>
          <div className="divider" />
          <p className={styles.heroText}>
            Das Sterlitz ist ein Ort für gemeinsame Abende. Ob Gespräch an der Theke, Billard im hinteren Bereich oder ein langer Abend mit Freunden – hier findet jeder seinen Platz.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

/* ── Two Zones ─────────────────────────────────────────────────────── */
function TwoZonesSection() {
  return (
    <section className={`section section--dark ${styles.zonesSection}`}>
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Zwei Bereiche"
            title="Vorne oder hinten – du entscheidest."
            subtitle="Das Sterlitz bietet zwei Bereiche mit eigenem Charakter. Beide verbunden durch das gleiche Gastgefühl."
          />
        </FadeIn>

        <div className={styles.zonesGrid}>
          <FadeIn delay={100}>
            <div className={styles.zoneCard}>
              <PlaceholderImage
                label="Nichtraucherbereich – Bar & Lounge"
                height={260}
                variant="lounge"
                style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
              />
              <div className={styles.zoneBody}>
                <div className={styles.zoneBadge}>Vorderer Bereich</div>
                <h3 className={styles.zoneTitle}>Bar, Lounge & Bistro</h3>
                <p className={styles.zoneSubtitle}>Nichtraucherzone · ca. 30 Plätze</p>
                <div className="divider" style={{ margin: '14px 0 16px' }} />
                <p className={styles.zoneText}>
                  Der vordere Bereich empfängt dich mit der modernen schwarzen Theke, weißen Lounge-Sitzgruppen und warmer indirekter Beleuchtung. Hier fühlt man sich sofort wohl – ob für einen schnellen Kaffee am Nachmittag, ein Abendessen zu zweit oder einen langen Abend mit guten Gesprächen.
                </p>
                <ul className={styles.zoneFeatures}>
                  <li>Moderne Bar-Theke mit Cem & Can</li>
                  <li>Lounge-Sitzgruppen in Weiß</li>
                  <li>Bistro-Angebot – Speisen & Snacks</li>
                  <li>Ruhige Atmosphäre, kein Durchgangsverkehr</li>
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div className={`${styles.zoneCard} ${styles.zoneCardGold}`}>
              <PlaceholderImage
                label="Raucherbereich – Billard & Dart"
                height={260}
                variant="bar"
                style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
              />
              <div className={styles.zoneBody}>
                <div className={`${styles.zoneBadge} ${styles.zoneBadgeGold}`}>Hinterer Bereich</div>
                <h3 className={styles.zoneTitle}>Spiele & mehr</h3>
                <p className={styles.zoneSubtitle}>Separater Raucherbereich (Glastür) · ca. 20–30 Plätze</p>
                <div className="divider" style={{ margin: '14px 0 16px', background: 'linear-gradient(90deg, var(--gold), transparent)' }} />
                <p className={styles.zoneText}>
                  Durch eine Glastür betritt man einen Bereich, der für entspannte Spielabende gemacht ist. Billard und Steel-Dart – hier geht es etwas lebhafter zu, ohne dass es laut wird. Für alle, die einen Abend mit mehr als nur Drinks erleben wollen.
                </p>
                <ul className={styles.zoneFeatures}>
                  <li>Billardtisch – immer spielbereit</li>
                  <li>Steel-Dart</li>
                  <li>Eigene Raucherzone, durch Glastür getrennt</li>
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

/* ── Activities ────────────────────────────────────────────────────── */
const activities = [
  {
    id: 'billard',
    icon: '🎱',
    title: 'Billard',
    description:
      'Der Billardtisch ist einer der Lieblingsplätze unserer Stammgäste. Spontane Runde zu zweit oder ein richtiger Abend mit Freunden – hier zeigt sich, wer das Spiel wirklich kann.',
    variant: 'bar' as const,
    imagePlaceholder: 'Foto: Billardtisch',
  },
  {
    id: 'steel-dart',
    icon: '🎯',
    title: 'Steel-Dart',
    description:
      'Echtes Dartgefühl, echte Scheibe. Steel-Dart für alle, die es ernst meinen – oder einfach mal ausprobieren wollen. Ein paar Runden zum Aufwärmen, dann zeigt sich, wer wirklich trifft.',
    variant: 'bar' as const,
    imagePlaceholder: 'Foto: Steel-Dart-Scheibe',
  },
]

function ActivitiesSection() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Im hinteren Bereich"
            title="Spiel, Begegnung, gemeinsame Abende."
            subtitle="Billard und Steel-Dart im separaten Raucherbereich – für alle, die den Abend etwas intensiver erleben wollen."
          />
        </FadeIn>

        <div className={styles.activitiesGrid}>
          {activities.map((act, i) => (
            <FadeIn key={act.id} delay={i * 90}>
              <div className={styles.activityCard}>
                <PlaceholderImage
                  label={act.imagePlaceholder}
                  height={200}
                  variant={act.variant}
                  style={{ borderRadius: 'var(--radius-md) var(--radius-md) 0 0' }}
                />
                <div className={styles.activityBody}>
                  <div className={styles.activityIcon}>{act.icon}</div>
                  <h3 className={styles.activityTitle}>{act.title}</h3>
                  <p className={styles.activityText}>{act.description}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ── Sports ────────────────────────────────────────────────────────── */
function SportsSection() {
  return (
    <section className={`section section--dark ${styles.sportsSection}`}>
      <div className="container">
        <div className={styles.sportsInner}>
          <FadeIn direction="right">
            <div>
              <p className="section-label">Live-Sport</p>
              <h2 className={styles.sportsTitle}>
                Fußball live.<br />
                <em>Mit echten Fans.</em>
              </h2>
              <div className="divider" />
              <p>
                Bundesliga, Champions League, Länderspiele und mehr – das Sterlitz überträgt Live-Sport via Sky und DAZN. Kein Sofa zu Hause kommt an dieses Gefühl heran.
              </p>
              <p style={{ marginTop: 16 }}>
                Einfach vorbeikommen, Platz nehmen und mitfiebern. Mit einem kühlen Bier und echten Fans um einen herum.
              </p>
              <div className={styles.sportsBadges}>
                <span className={styles.sportsBadge}>Sky</span>
                <span className={styles.sportsBadge}>DAZN</span>
                <span className={styles.sportsBadge}>Bundesliga</span>
                <span className={styles.sportsBadge}>Champions League</span>
              </div>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={150}>
            <PlaceholderImage
              label="Foto: Fußball-Abend im Sterlitz"
              height={380}
              variant="lounge"
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

/* ── Events ────────────────────────────────────────────────────────── */
function EventsSection() {
  return (
    <section className="section">
      <div className="container">
        <FadeIn>
          <SectionTitle
            label="Veranstaltungen"
            title="Was ist los im Sterlitz?"
            subtitle="Aktuelle Events und besondere Abende – einfach vorbeischauen oder an der Theke nachfragen."
          />
        </FadeIn>

        <div className={styles.eventsContent}>
          {events.length === 0 ? (
            <FadeIn delay={100}>
              <div className={styles.emptyEvents}>
                <div className={styles.emptyEventsIcon}>📅</div>
                <h3 className={styles.emptyEventsTitle}>Neue Veranstaltungen sind bereits in Planung.</h3>
                <p className={styles.emptyEventsText}>
                  Schaut regelmäßig vorbei oder fragt direkt an der Theke nach – Cem und Can wissen immer, was als nächstes kommt.
                </p>
                <Link to="/kontakt" className="btn btn--outline" style={{ marginTop: 20 }}>
                  Kontakt aufnehmen
                </Link>
              </div>
            </FadeIn>
          ) : (
            <div className={styles.eventsGrid}>
              {events.map((event, i) => {
                const date = new Date(event.date)
                const dateStr = date.toLocaleDateString('de-DE', {
                  weekday: 'long',
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric',
                })
                return (
                  <FadeIn key={event.id} delay={i * 80}>
                    <div className={styles.eventCard}>
                      <div className={styles.eventDate}>
                        <span className={styles.eventDay}>{date.getDate()}</span>
                        <span className={styles.eventMonth}>
                          {date.toLocaleDateString('de-DE', { month: 'short' })}
                        </span>
                      </div>
                      <div className={styles.eventInfo}>
                        {event.tag && <span className={styles.eventTag}>{event.tag}</span>}
                        <h3 className={styles.eventTitle}>{event.title}</h3>
                        <p className={styles.eventDateStr}>{dateStr}</p>
                        <p className={styles.eventDesc}>{event.description}</p>
                      </div>
                    </div>
                  </FadeIn>
                )
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

/* ── Private Events ────────────────────────────────────────────────── */
function PrivateEventsSection() {
  return (
    <section className={`section section--card ${styles.privateSection}`}>
      <div className="container">
        <div className={styles.privateInner}>
          <FadeIn direction="right">
            <div>
              <p className="section-label">Private Feiern</p>
              <h2 className={styles.privateTitle}>Euer besonderer Abend.</h2>
              <div className="divider" />
              <p>
                Das Sterlitz eignet sich hervorragend für private Feierlichkeiten. Geburtstage, Jubiläen, Firmenfeiern, Workshops, Taufen – wir schaffen den Rahmen, ihr füllt ihn.
              </p>
              <p style={{ marginTop: 16 }}>
                Private Events finden meist im hinteren Bereich statt – flexibel, gemütlich, mit eigenem Charakter. Kein leerer Veranstaltungsraum, sondern echte Bar-Atmosphäre für eure Feier.
              </p>
              <ul className={styles.privateList}>
                <li>Geburtstage & Jubiläen</li>
                <li>Firmenfeiern & Team-Events</li>
                <li>Taufen & Familienfeierlichkeiten</li>
                <li>Workshops & private Treffen</li>
              </ul>
              <p className={styles.privatePlaces}>ca. 20–30 Plätze im hinteren Bereich</p>
              <Link to="/kontakt" className="btn btn--primary" style={{ marginTop: 28 }}>
                Anfrage stellen
              </Link>
            </div>
          </FadeIn>
          <FadeIn direction="left" delay={150}>
            <PlaceholderImage
              label="Foto: Private Feier im Sterlitz"
              height={400}
              variant="lounge"
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
