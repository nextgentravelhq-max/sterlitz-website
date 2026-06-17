import { FadeIn } from '../components/ui/FadeIn'
import styles from './LegalPage.module.css'

export default function ImpressumPage() {
  return (
    <main className={styles.page}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Rechtliches</p>
          <h1 className={styles.title}>Impressum</h1>
          <div className="divider" />

          <div className={styles.content}>
            <div className={styles.placeholder}>
              <p className={styles.placeholderNote}>
                [PLATZHALTER] Das Impressum wird hier eingetragen, sobald alle Pflichtangaben vorliegen.
              </p>
            </div>

            <section className={styles.section}>
              <h2>Angaben gemäß § 5 TMG</h2>
              <p>
                [Name des Inhabers / der Inhabergemeinschaft eintragen]<br />
                Seestraße [Hausnummer eintragen]<br />
                13347 Berlin
              </p>
            </section>

            <section className={styles.section}>
              <h2>Kontakt</h2>
              <p>
                Telefon: +49 30 [Nummer eintragen]<br />
                E-Mail: [E-Mail-Adresse eintragen]
              </p>
            </section>

            <section className={styles.section}>
              <h2>Umsatzsteuer-ID</h2>
              <p>
                [Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG eintragen]
              </p>
            </section>

            <section className={styles.section}>
              <h2>Zuständige Aufsichtsbehörde</h2>
              <p>
                [Zuständige Behörde und Gewerbegenehmigung eintragen]
              </p>
            </section>

            <section className={styles.section}>
              <h2>Streitschlichtung</h2>
              <p>
                Die Europäische Kommission stellt eine Plattform zur Online-Streitbeilegung (OS) bereit:{' '}
                <a href="https://ec.europa.eu/consumers/odr/" target="_blank" rel="noopener noreferrer">
                  https://ec.europa.eu/consumers/odr/
                </a>
              </p>
              <p>
                Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </section>

            <section className={styles.section}>
              <h2>Haftung für Inhalte</h2>
              <p>
                Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 TMG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen.
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </main>
  )
}
