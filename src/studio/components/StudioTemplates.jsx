import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import templates from '../../templates/registry.js'
import { CATEGORIES } from '../../gallery/data/categories.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioTemplates.module.css'

const FILTER_TABS = [
    { id: 'Featured', label: 'Featured (Dental & School)' },
    { id: 'All', label: 'All Templates' },
    ...CATEGORIES.map((c) => ({ id: c.name, label: c.name })),
]

export default function StudioTemplates({ onCustomizeTemplate }) {
    const [activeFilter, setActiveFilter] = useState('Featured')

    const visibleTemplates = useMemo(() => {
        if (activeFilter === 'Featured') {
            const dentalFresh = templates.find((t) => t.slug === 'clinic-fresh')
            const schoolCampus = templates.find((t) => t.slug === 'school-campus')
            const dentalPremium = templates.find((t) => t.slug === 'dental-premium')
            const schoolHorizon = templates.find((t) => t.slug === 'school-horizon')
            return [dentalFresh, schoolCampus, dentalPremium, schoolHorizon].filter(Boolean)
        }
        if (activeFilter === 'All') {
            return templates
        }
        return templates.filter((t) => t.category === activeFilter)
    }, [activeFilter])

    const activeCategoryObj = CATEGORIES.find((c) => c.name === activeFilter)

    return (
        <section id="templates" className={styles.section} aria-labelledby="templates-heading">
            <div className={styles.container}>
                <div className={styles.topHeader}>
                    <div>
                        <p className={styles.eyebrow}>Template Showcase</p>
                        <h2 id="templates-heading" className={styles.title}>
                            Explore Our Website Templates.
                        </h2>
                        <p className={styles.subtitle}>
                            Choose a design that matches your business. We customize it to reflect your brand, services and requirements.
                        </p>
                    </div>

                    {activeCategoryObj && (
                        <Link to={`/categories/${activeCategoryObj.slug}`} className={styles.categoryPageLink}>
                            Open {activeCategoryObj.name} Gallery
                            <GalleryIcon name="arrowUpRight" size={15} />
                        </Link>
                    )}
                </div>

                <div className={styles.filterBar} role="group" aria-label="Filter website templates by industry">
                    {FILTER_TABS.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            className={`${styles.filterBtn} ${activeFilter === tab.id ? styles.filterBtnActive : ''}`}
                            aria-pressed={activeFilter === tab.id}
                            onClick={() => setActiveFilter(tab.id)}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <ul className={styles.grid}>
                    {visibleTemplates.map((template) => (
                        <li key={template.id} className={styles.card}>
                            <div className={styles.mockupStage}>
                                <div className={styles.desktopBezel}>
                                    <div className={styles.bezelTop}>
                                        <span />
                                        <span />
                                        <span />
                                        <p>{template.previewHero?.brand || template.name}</p>
                                    </div>
                                    <img
                                        src={template.previewImage}
                                        alt={`${template.name} desktop preview`}
                                        loading="lazy"
                                    />
                                </div>

                                <div className={styles.mobileBezel} aria-hidden="true">
                                    <div className={styles.mobileNotch} />
                                    <img src={template.previewImage} alt="" loading="lazy" />
                                </div>
                            </div>

                            <div className={styles.cardBody}>
                                <div className={styles.metaRow}>
                                    <span className={styles.industryPill}>{template.category}</span>
                                    <span className={styles.styleTag}>{template.style}</span>
                                </div>

                                <h3 className={styles.cardTitle}>{template.name}</h3>
                                <p className={styles.cardDesc}>{template.description}</p>

                                <div className={styles.btnGroup}>
                                    <Link to={template.path} className={styles.demoBtn}>
                                        View Demo
                                        <GalleryIcon name="arrowUpRight" size={14} />
                                    </Link>
                                    <Link to={template.previewPath} className={styles.exploreBtn}>
                                        <GalleryIcon name="tablet" size={14} />
                                        Explore Template
                                    </Link>
                                    <a
                                        href="#contact"
                                        className={styles.customizeBtn}
                                        onClick={() => onCustomizeTemplate?.(template)}
                                    >
                                        Customize This Design
                                    </a>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
