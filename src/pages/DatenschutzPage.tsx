import { FadeIn } from '../components/ui/FadeIn'
import styles from './LegalPage.module.css'

export default function DatenschutzPage() {
  return (
    <main className={styles.page}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Rechtliches</p>
          <h1 className={styles.title}>Datenschutzerklärung</h1>
          <div className="divider" />

          <div className={styles.content}>
            <div className={styles.placeholder}>
              <p className={styles.placeholderNote}>
                [PLATZHALTER] Die vollständige Datenschutzerklärung wird hier eingetragen. Bitte eine rechtssichere Datenschutzerklärung, z.B. über einen Datenschutz-Generator, erstellen.
              </p>
            </div>

            <section className={styles.section}>
              <h2>1. Datenschutz auf einen Blick</h2>
              <h3>Allgemeine Hinweise</h3>
              <p>
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </section>

            <section className={styles.section}>
              <h2>2. Verantwortliche Stelle</h2>
              <p>
                Verantwortlich für die Datenverarbeitung auf dieser Website ist:<br />
                [Name und Adresse der verantwortlichen Stelle eintragen]<br />
                E-Mail: [E-Mail-Adresse eintragen]
              </p>
            </section>

            <section className={styles.section}>
              <h2>3. Datenerfassung auf dieser Website</h2>
              <h3>Cookies</h3>
              <p>
                Diese Website verwendet keine Tracking-Cookies. Es werden lediglich technisch notwendige Cookies verwendet, sofern diese für den Betrieb der Website erforderlich sind.
              </p>
              <h3>Server-Log-Dateien</h3>
              <p>
                Der Provider der Seiten erhebt und speichert automatisch Informationen in sogenannten Server-Log-Dateien, die Ihr Browser automatisch übermittelt. [Vollständige Beschreibung eintragen]
              </p>
            </section>

            <section className={styles.section}>
              <h2>4. Ihre Rechte</h2>
              <p>
                Sie haben jederzeit das Recht auf unentgeltliche Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger und den Zweck der Datenverarbeitung sowie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten.
              </p>
            </section>

            <section className={styles.section}>
              <h2>5. Hosting</h2>
              <p>
                [Angaben zum Hosting-Anbieter eintragen]
              </p>
            </section>
          </div>
        </FadeIn>
      </div>
    </main>
  )
}
