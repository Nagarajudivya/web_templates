import { useMemo, useState } from 'react'
import templates, { getTemplatesByCategory } from '../templates/registry.js'
import { CATEGORIES } from './data/categories.js'
import GalleryNavbar from './components/GalleryNavbar.jsx'
import TemplateCard from './components/TemplateCard.jsx'
import GalleryContact from './components/GalleryContact.jsx'
import GalleryIcon from './components/GalleryIcon.jsx'
import styles from './GalleryPage.module.css'

export default function GalleryPage() {
    const [activeCategory, setActiveCategory] = useState('All')
    const [searchQuery, setSearchQuery] = useState('')

    const visibleGroups = useMemo(() => {
        const query = searchQuery.trim().toLowerCase()
        return CATEGORIES.filter((category) => activeCategory === 'All' || category.name === activeCategory)
            .map((category) => {
                const items = getTemplatesByCategory(category.name).filter((item) => {
                    if (!query) return true
                    return (
                        item.name.toLowerCase().includes(query) ||
                        item.category.toLowerCase().includes(query) ||
                        item.style.toLowerCase().includes(query) ||
                        item.description.toLowerCase().includes(query)
                    )
                })
                return { category, items }
            })
            .filter((group) => group.items.length > 0)
    }, [activeCategory, searchQuery])

    const totalTemplatesCount = templates.length

    return (
        <div className={styles.page}>
            <GalleryNavbar />

            <header className={styles.hero}>
                <div className={styles.container}>
                    <p className={styles.eyebrow}>The Template Universe</p>
                    <h1 className={styles.heroTitle}>
                        Find your industry.
                        <br />
                        Make it yours.
                    </h1>
                    <p className={styles.heroLead}>
                        Explore {totalTemplatesCount} tailored website experiences across dental clinics,
                        kindergartens, orthopaedics, schools, restaurants, hotels, hospitals, and colleges.
                    </p>

                    <div className={styles.filterToolbar}>
                        <div className={styles.filterPills} role="group" aria-label="Filter categories">
                            <button
                                type="button"
                                className={`${styles.filterPill} ${activeCategory === 'All' ? styles.filterPillActive : ''}`}
                                aria-pressed={activeCategory === 'All'}
                                onClick={() => setActiveCategory('All')}
                            >
                                All templates
                            </button>
                            {CATEGORIES.map((category) => (
                                <button
                                    key={category.id}
                                    type="button"
                                    className={`${styles.filterPill} ${activeCategory === category.name ? styles.filterPillActive : ''}`}
                                    aria-pressed={activeCategory === category.name}
                                    onClick={() => setActiveCategory(category.name)}
                                >
                                    {category.name}
                                </button>
                            ))}
                        </div>

                        <label className={styles.searchWrap}>
                            <span className={styles.srOnly}>Search templates or industries</span>
                            <GalleryIcon name="search" size={16} />
                            <input
                                type="search"
                                className={styles.searchInput}
                                placeholder="Search templates..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </label>
                    </div>
                </div>
            </header>

            <main>
                <section id="templates" className={styles.catalogSection} aria-label="Website templates by category">
                    <div className={styles.container}>
                        {visibleGroups.length > 0 ? (
                            <div className={styles.groupsStack}>
                                {visibleGroups.map(({ category, items }) => (
                                    <div key={category.id} className={styles.categoryGroup}>
                                        <div className={styles.catalogHeader}>
                                            <div>
                                                <h2 className={styles.sectionTitle}>{category.name}</h2>
                                                <p className={styles.categorySummary}>{category.description}</p>
                                            </div>
                                            <span className={styles.countBadge}>
                                                {String(items.length).padStart(2, '0')}
                                            </span>
                                        </div>

                                        <ul className={styles.grid}>
                                            {items.map((template) => (
                                                <TemplateCard key={template.id} template={template} />
                                            ))}
                                        </ul>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className={styles.emptyState}>
                                <p>No matching templates found for &ldquo;{searchQuery}&rdquo;.</p>
                                <button
                                    type="button"
                                    className={styles.resetBtn}
                                    onClick={() => {
                                        setActiveCategory('All')
                                        setSearchQuery('')
                                    }}
                                >
                                    Show all templates
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                <GalleryContact />
            </main>
        </div>
    )
}
