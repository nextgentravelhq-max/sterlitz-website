import { useState, useEffect, useCallback } from 'react'
import { FadeIn } from '../components/ui/FadeIn'
import { menuCategories, menuGroups } from '../data/menu'
import type { MenuItem } from '../data/menu'
import styles from './KartePage.module.css'

const tagLabels: Record<NonNullable<MenuItem['tag']>, string> = {
  neu: 'Neu',
  empfehlung: 'Empfehlung',
  klassiker: 'Klassiker',
  vegan: 'Vegan',
  vegetarisch: 'Vegetarisch',
}

const tagColors: Record<NonNullable<MenuItem['tag']>, string> = {
  neu: 'var(--gold)',
  empfehlung: 'var(--olive-light)',
  klassiker: 'var(--text-secondary)',
  vegan: '#7bbf7b',
  vegetarisch: '#a8c97a',
}

export default function KartePage() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0].id)

  const scrollToCategory = useCallback((id: string) => {
    setActiveCategory(id)
    const el = document.getElementById(`category-${id}`)
    if (el) {
      const offset = 152
      const top = el.getBoundingClientRect().top + window.scrollY - offset
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }, [])

  // Sync active category while scrolling
  useEffect(() => {
    const onScroll = () => {
      const offset = 200
      for (const cat of [...menuCategories].reverse()) {
        const el = document.getElementById(`category-${cat.id}`)
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveCategory(cat.id)
          return
        }
      }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Group categories
  const groupedCategories = Object.entries(menuGroups) as [keyof typeof menuGroups, string][]

  return (
    <main className={styles.page}>
      {/* Page Header */}
      <section className={styles.header}>
        <div className="container">
          <FadeIn>
            <p className="section-label">Sterlitz · Berlin-Wedding</p>
            <h1 className={styles.pageTitle}>Speisen & Getränke</h1>
            <div className="divider" />
            <div className={styles.headerMeta}>
              <p className={styles.pageSubtitle}>
                Alle Preise inkl. MwSt. · Änderungen vorbehalten.
              </p>
              <div className={styles.qrHint}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flexShrink: 0, color: 'var(--olive)' }}>
                  <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                  <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="1.5" />
                  <path d="M14 14h.01M14 17h3M17 14v3M20 17v3M20 14h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <span>Diese digitale Karte ist für den schnellen Blick am Tisch optimiert.</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <div className={styles.layout}>
        {/* Sticky Category Sidebar */}
        <aside className={styles.aside}>
          <nav className={styles.categoryNav} aria-label="Kategorien">
            {groupedCategories.map(([groupKey, groupLabel]) => (
              <div key={groupKey} className={styles.navGroup}>
                <p className={styles.navGroupTitle}>{groupLabel}</p>
                {menuCategories
                  .filter((c) => c.group === groupKey)
                  .map((cat) => (
                    <button
                      key={cat.id}
                      className={`${styles.catBtn} ${activeCategory === cat.id ? styles.catBtnActive : ''}`}
                      onClick={() => scrollToCategory(cat.id)}
                      type="button"
                    >
                      {cat.label}
                    </button>
                  ))}
              </div>
            ))}
          </nav>
        </aside>

        {/* Content */}
        <div className={styles.content}>
          {/* Mobile Tab Scroll */}
          <div className={styles.mobileTabs} role="tablist" aria-label="Kategorien">
            {groupedCategories.map(([groupKey, groupLabel]) => (
              <div key={groupKey} className={styles.mobileTabGroup}>
                <span className={styles.mobileTabGroupLabel}>{groupLabel}</span>
                {menuCategories
                  .filter((c) => c.group === groupKey)
                  .map((cat) => (
                    <button
                      key={cat.id}
                      role="tab"
                      aria-selected={activeCategory === cat.id}
                      className={`${styles.mobileTab} ${activeCategory === cat.id ? styles.mobileTabActive : ''}`}
                      onClick={() => scrollToCategory(cat.id)}
                      type="button"
                    >
                      {cat.label}
                    </button>
                  ))}
              </div>
            ))}
          </div>

          {/* Group Sections */}
          {groupedCategories.map(([groupKey, groupLabel], groupIdx) => (
            <div key={groupKey}>
              {/* Group Divider */}
              <div className={`${styles.groupDivider} ${groupIdx === 0 ? styles.groupDividerFirst : ''}`}>
                <span className={styles.groupDividerLabel}>{groupLabel}</span>
              </div>

              {menuCategories
                .filter((c) => c.group === groupKey)
                .map((cat) => (
                  <section
                    key={cat.id}
                    id={`category-${cat.id}`}
                    className={styles.categorySection}
                  >
                    <FadeIn>
                      <div className={styles.categoryHeader}>
                        <h2 className={styles.categoryTitle}>{cat.label}</h2>
                      </div>
                    </FadeIn>

                    <div className={styles.itemsGrid}>
                      {cat.items.map((item, i) => (
                        <FadeIn key={item.id} delay={i * 30}>
                          <div className={styles.item}>
                            <div className={styles.itemMain}>
                              <div className={styles.itemNameRow}>
                                <span className={styles.itemName}>{item.name}</span>
                                {item.tag && (
                                  <span
                                    className={styles.itemTag}
                                    style={{ color: tagColors[item.tag], borderColor: `${tagColors[item.tag]}40` }}
                                  >
                                    {tagLabels[item.tag]}
                                  </span>
                                )}
                              </div>
                              {item.description && (
                                <span className={styles.itemDesc}>{item.description}</span>
                              )}
                            </div>
                            <span className={styles.itemPrice}>{item.price}</span>
                          </div>
                        </FadeIn>
                      ))}
                    </div>
                  </section>
                ))}
            </div>
          ))}

          <FadeIn>
            <div className={styles.menuNote}>
              <p>Alle Preise inkl. MwSt. · Bei Allergien oder Unverträglichkeiten bitte unser Personal ansprechen.</p>
              <p style={{ marginTop: 8 }}>Änderungen der Karte bleiben vorbehalten.</p>
            </div>
          </FadeIn>
        </div>
      </div>
    </main>
  )
}
