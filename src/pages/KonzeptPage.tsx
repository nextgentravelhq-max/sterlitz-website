import { Link } from 'react-router-dom'
import { FadeIn } from '../components/ui/FadeIn'
import { SectionTitle } from '../components/ui/SectionTitle'
import { PlaceholderImage } from '../components/ui/PlaceholderImage'
import styles from './KonzeptPage.module.css'

export default function KonzeptPage() {
  return (
    <main className={styles.page}>
      <PageHero />
      <CafeSection />
      <BarSection />
      <BistroSection />
      <AtmosphereNote />
    </main>
  )
}

function PageHero() {
  return (
    <section className={styles.hero}>
      <div className="container">
        <FadeIn>
          <p className="section-label">Was wir sind</p>
          <h1 className={styles.heroTitle}>Café · Bar · Bistro</h1>
          <div className="divider" />
          <p className={styles.heroText}>
            Nicht nur Café. Nicht nur Bar. Nicht nur Bistro.
            Sondern ein Ort, der sich dem Abend anpasst – und dem Menschen, der gerade da ist.
          </p>
          <p className={styles.heroTextSub}>
            Das Sterlitz vereint drei Konzepte unter einem Dach. Kein Kompromiss, sondern eine echte Einheit, die je nach Stimmung und Tageszeit ihre eigene Qualität entfaltet.
          </p>
        </FadeIn>
      </div>
    </section>
  )
}

function CafeSection() {
  return (
    <section className={`section ${styles.conceptSection}`}>
      <div className="container">
        <div className={`${styles.conceptInner} ${styles.conceptLeft}`}>
          <FadeIn direction="right" className={styles.conceptText}>
            <p className="section-label">01</p>
            <h2 className={styles.conceptHeading}>Das Café</h2>
            <div className="divider" />
            <p>
              Manchmal braucht man keinen großen Anlass. Nur einen guten Kaffee, einen ruhigen Platz und vielleicht ein Gespräch, das sich ergibt. Das Sterlitz öffnet täglich ab dem Nachmittag – für alle, die ankommen möchten, bevor der Abend beginnt.
            </p>
            <p style={{ marginTop: 16 }}>
              Frisch gebrühter Espresso, Cappuccino, Latte Macchiato – und warme Alternativen für alle, die lieber Tee oder heiße Schokolade trinken. Keine Hektik, kein Gedränge. Einfach da sein.
            </p>
            <ul className={styles.featureList}>
              <li>Espresso, Cappuccino, Latte Macchiato</li>
              <li>Tee, heiße Schokolade, Café Crème</li>
              <li>Ruhige Sitzplätze im Nichtraucherbereich</li>
              <li>Ab Nachmittag geöffnet – ohne Reservierung</li>
            </ul>
            <Link to="/karte" className="btn btn--outline" style={{ marginTop: 28 }}>
              Zur Getränkekarte
            </Link>
          </FadeIn>
          <FadeIn direction="left" delay={150} className={styles.conceptImage}>
            <PlaceholderImage
              label="Café – Kaffee & Atmosphäre"
              height={460}
              variant="food"
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function BarSection() {
  return (
    <section className={`section section--dark ${styles.conceptSection}`}>
      <div className="container">
        <div className={`${styles.conceptInner} ${styles.conceptRight}`}>
          <FadeIn direction="left" delay={150} className={styles.conceptImage}>
            <PlaceholderImage
              label="Bar – Drinks & Theke"
              height={460}
              variant="bar"
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </FadeIn>
          <FadeIn direction="right" className={styles.conceptText}>
            <p className="section-label">02</p>
            <h2 className={styles.conceptHeading}>Die Bar</h2>
            <div className="divider" />
            <p>
              Die schwarze Theke ist das Herzstück des Sterlitz. Hier entstehen Drinks, die man nicht vergisst – Klassiker, die funktionieren, und Longdrinks, die überraschen. Dahinter: echte Menschen, keine Anonymität.
            </p>
            <p style={{ marginTop: 16 }}>
              Cem und Can stehen täglich selbst da. Man kennt sich, man begrüßt sich, man bleibt gerne länger. Das Sterlitz ist eine Bar für internationale Gäste – aus Wedding und aus aller Welt – die alle dasselbe suchen: einen echten Abend.
            </p>
            <ul className={styles.featureList}>
              <li>Longdrinks & Cocktails nach Klassikern</li>
              <li>Bier vom Fass und aus der Flasche</li>
              <li>Wein, Aperitife, Aperol Spritz & mehr</li>
              <li>Spirituosen & Whiskey-Auswahl</li>
              <li>Alkoholfreie Alternativen immer verfügbar</li>
            </ul>
            <Link to="/karte" className="btn btn--primary" style={{ marginTop: 28 }}>
              Zur Getränkekarte
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function BistroSection() {
  return (
    <section className={`section ${styles.conceptSection}`}>
      <div className="container">
        <div className={`${styles.conceptInner} ${styles.conceptLeft}`}>
          <FadeIn direction="right" className={styles.conceptText}>
            <p className="section-label">03</p>
            <h2 className={styles.conceptHeading}>Das Bistro</h2>
            <div className="divider" />
            <p>
              Kein Restaurant, das man reservieren muss. Kein Konzept, das erklärt werden will. Das Bistro-Angebot im Sterlitz ist ehrlich, unkompliziert und wirklich gut – weil Kochen hier keine Pflichterfüllung ist, sondern Leidenschaft.
            </p>
            <p style={{ marginTop: 16 }}>
              Warme Pasta-Gerichte, Flammkuchen in verschiedenen Varianten, Snacks und kleine Mahlzeiten, die einen langen Abend tragen. Essen, das satt macht und guttut – ohne großes Theater.
            </p>
            <ul className={styles.featureList}>
              <li>Hausgemachte Pasta – Bolognese, Carbonara, Arrabbiata</li>
              <li>Flammkuchen classic, Lachs, vegetarisch & mehr</li>
              <li>Nachos, Baguette, Tapas und warme Snacks</li>
              <li>Käseplatte und weitere Kleinigkeiten</li>
            </ul>
            <Link to="/karte" className="btn btn--outline" style={{ marginTop: 28 }}>
              Zur Speisekarte
            </Link>
          </FadeIn>
          <FadeIn direction="left" delay={150} className={styles.conceptImage}>
            <PlaceholderImage
              label="Bistro – Essen & Atmosphäre"
              height={460}
              variant="food"
              style={{ borderRadius: 'var(--radius-md)' }}
            />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}

function AtmosphereNote() {
  return (
    <section className={`section section--card`}>
      <div className="container">
        <FadeIn>
          <div className={styles.note}>
            <SectionTitle
              label="Das Besondere"
              title="Ein Ort für alle."
              align="center"
            />
            <p className={styles.noteText}>
              Das Sterlitz ist kein exklusiver Club und kein gewöhnliches Lokal. Es ist ein Ort, an dem sich Menschen begegnen – zwischen 20 und 70, aus Wedding und aus aller Welt. Als Stammgast oder zum ersten Mal. Alle willkommen.
            </p>
            <p className={styles.noteText}>
              Warm, hochwertig, bodenständig. Dunkler Holzfußboden, salbeigrüne Wände, schwarze Theke, weiße Möbel als Kontrast. Pflanzen, indirektes Licht, Billard im hinteren Bereich. Eine Atmosphäre, in der man sich sofort wohlfühlt – und länger bleibt als geplant.
            </p>
            <div className={styles.noteStats}>
              <div className={styles.noteStat}>
                <span className={styles.noteStatValue}>1993</span>
                <span className={styles.noteStatLabel}>Gründungsjahr</span>
              </div>
              <div className={styles.noteStatDivider} />
              <div className={styles.noteStat}>
                <span className={styles.noteStatValue}>2</span>
                <span className={styles.noteStatLabel}>Bereiche</span>
              </div>
              <div className={styles.noteStatDivider} />
              <div className={styles.noteStat}>
                <span className={styles.noteStatValue}>3</span>
                <span className={styles.noteStatLabel}>Konzepte</span>
              </div>
              <div className={styles.noteStatDivider} />
              <div className={styles.noteStat}>
                <span className={styles.noteStatValue}>1</span>
                <span className={styles.noteStatLabel}>Seele</span>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
