import { useState } from 'react'
import { FadeIn } from '../components/ui/FadeIn'
import { galleryCategories, galleryItems } from '../data/gallery'
import type { GalleryCategory } from '../data/gallery'
import styles from './GalleriePage.module.css'

const variantMap: Record<string, 'bar' | 'food' | 'lounge' | 'outdoor' | 'historic' | 'person' | 'default'> = {
  bar: 'bar',
  lounge: 'lounge',
  billard: 'bar',
  dart: 'bar',
  essen: 'food',
  drinks: 'bar',
  aussen: 'outdoor',
  team: 'person',
  historie: 'historic',
}

export default function GalleriePage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('alle')

  const filtered =
    activeCategory === 'alle'
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  return (
    <main className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className="container">
          <FadeIn>
            <p className="section-label">Eindrücke</p>
            <h1 className={styles.heroTitle}>Galerie</h1>
            <div className="divider" />
            <p className={styles.heroText}>
              Bilder aus dem Sterlitz – Bar, Lounge, Spiele und mehr. Die Fotos entstehen schrittweise und werden hier kontinuierlich ergänzt.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className={styles.filterBar}>
        <div className="container">
          <div className={styles.filterTabs}>
            {galleryCategories.map((cat) => (
              <button
                key={cat.id}
                className={`${styles.filterTab} ${activeCategory === cat.id ? styles.filterTabActive : ''}`}
                onClick={() => setActiveCategory(cat.id)}
                type="button"
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className={styles.gallerySection}>
        <div className="container">
          <div className={styles.galleryGrid}>
            {filtered.map((item, i) => {
              const heightMap = {
                landscape: 260,
                portrait: 380,
                square: 300,
              }
              const height = heightMap[item.aspectRatio ?? 'square']

              return (
                <FadeIn
                  key={item.id}
                  delay={Math.min(i * 50, 400)}
                  className={`${styles.galleryItem} ${styles[`ratio-${item.aspectRatio ?? 'square'}`]}`}
                >
                  <div className={styles.galleryImageWrap}>
                    <div
                      className={styles.galleryPlaceholder}
                      style={{
                        height,
                        background: getGradient(variantMap[item.category]),
                      }}
                    >
                      <div className={styles.galleryOverlay}>
                        <span className={styles.galleryLabel}>{item.placeholder}</span>
                      </div>
                    </div>
                  </div>
                </FadeIn>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <FadeIn>
              <div className={styles.emptyGallery}>
                <p>Keine Bilder in dieser Kategorie.</p>
              </div>
            </FadeIn>
          )}
        </div>
      </section>

      <FadeIn>
        <div className={styles.galleryNote}>
          <div className="container">
            <p>
              Die Bildergalerie wächst. Hast du schöne Fotos aus dem Sterlitz?{' '}
              <a href="/kontakt" style={{ color: 'var(--olive)', textDecoration: 'underline' }}>
                Schreib uns gerne.
              </a>
            </p>
          </div>
        </div>
      </FadeIn>
    </main>
  )
}

function getGradient(variant: string): string {
  const gradients: Record<string, string> = {
    bar: 'linear-gradient(135deg, #1a1620 0%, #2a2028 40%, #1e1c1a 70%, #231e18 100%)',
    food: 'linear-gradient(135deg, #1c1a18 0%, #2a2218 40%, #221e18 100%)',
    lounge: 'linear-gradient(135deg, #1a1c20 0%, #1e2228 40%, #1a1c1e 100%)',
    outdoor: 'linear-gradient(135deg, #181c1a 0%, #1e241e 40%, #1a201c 100%)',
    historic: 'linear-gradient(135deg, #1c1c18 0%, #28261e 40%, #1e1c16 100%)',
    default: 'linear-gradient(135deg, #1c1c20 0%, #24222a 40%, #1c1a20 100%)',
  }
  return gradients[variant] ?? gradients.default
}
