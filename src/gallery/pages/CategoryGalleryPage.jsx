import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getCategoryBySlug } from '../data/categories.js'
import { getTemplatesByCategory } from '../../templates/registry.js'
import GalleryNavbar from '../components/GalleryNavbar.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import TemplateCard from '../components/TemplateCard.jsx'
import GalleryContact from '../components/GalleryContact.jsx'
import GalleryIcon from '../components/GalleryIcon.jsx'
import styles from './CategoryGalleryPage.module.css'

export default function CategoryGalleryPage() {
    const { categorySlug } = useParams()
    const category = getCategoryBySlug(categorySlug)
    const [activeStyle, setActiveStyle] = useState('All')

    if (!category) {
        return (
            <div className={styles.page}>
                <GalleryNavbar />
                <main className={styles.emptyState}>
                    <h1>Category not found</h1>
                    <p>We could not find the requested business category.</p>
                    <Link to="/" className={styles.backBtn}>
                        <GalleryIcon name="arrowLeft" size={16} />
                        Return to Main Categories
                    </Link>
                </main>
            </div>
        )
    }

    const categoryTemplates = getTemplatesByCategory(category.name)
    const stylesList = ['All', ...new Set(categoryTemplates.map((t) => t.style))]
    const visibleTemplates =
        activeStyle === 'All'
            ? categoryTemplates
            : categoryTemplates.filter((t) => t.style === activeStyle)

    const liveCount = categoryTemplates.filter((t) => t.status === 'available').length

    return (
        <div className={styles.page}>
            <GalleryNavbar />

            <main>
                <header className={styles.header}>
                    <div className={styles.container}>
                        <Breadcrumbs
                            items={[
                                { label: 'Categories', to: '/' },
                                { label: category.name },
                            ]}
                        />

                        <div className={styles.headerRow}>
                            <div>
                                <p className={styles.eyebrow}>
                                    <GalleryIcon name={category.icon} size={14} />
                                    Level 2 · {category.name} Templates
                                </p>
                                <h1 className={styles.title}>{category.name} Website Designs</h1>
                                <p className={styles.lead}>{category.description}</p>
                            </div>

                            <div className={styles.summaryPill}>
                                <strong>{categoryTemplates.length}</strong>
                                <span>
                                    {liveCount > 0
                                        ? `design${categoryTemplates.length > 1 ? 's' : ''} (${liveCount} live)`
                                        : `concept${categoryTemplates.length > 1 ? 's' : ''} ready to build`}
                                </span>
                            </div>
                        </div>

                        {stylesList.length > 2 && (
                            <div className={styles.filters} role="group" aria-label="Filter by design style">
                                {stylesList.map((styleName) => (
                                    <button
                                        key={styleName}
                                        type="button"
                                        className={`${styles.chip} ${activeStyle === styleName ? styles.chipActive : ''}`}
                                        aria-pressed={activeStyle === styleName}
                                        onClick={() => setActiveStyle(styleName)}
                                    >
                                        {styleName}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>
                </header>

                <section className={styles.gridSection} aria-label={`${category.name} templates`}>
                    <div className={styles.container}>
                        {visibleTemplates.length > 0 ? (
                            <ul className={styles.grid}>
                                {visibleTemplates.map((template) => (
                                    <TemplateCard key={template.id} template={template} showPreviewAction />
                                ))}
                            </ul>
                        ) : (
                            <div className={styles.emptyBox}>
                                <p>No templates match the selected style filter.</p>
                                <button
                                    type="button"
                                    className={styles.backBtn}
                                    onClick={() => setActiveStyle('All')}
                                >
                                    Show all {category.name} designs
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                <GalleryContact key={category.name} selectedCategory={category.name} />
            </main>
        </div>
    )
}
