import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getTemplateBySlug } from '../../templates/registry.js'
import { getCategoryByName } from '../data/categories.js'
import GalleryNavbar from '../components/GalleryNavbar.jsx'
import Breadcrumbs from '../components/Breadcrumbs.jsx'
import GalleryIcon from '../components/GalleryIcon.jsx'
import styles from './TemplatePreviewPage.module.css'

const VIEWPORTS = [
    { id: 'desktop', label: 'Desktop', icon: 'desktop', width: '100%' },
    { id: 'tablet', label: 'Tablet', icon: 'tablet', width: '768px' },
    { id: 'mobile', label: 'Mobile', icon: 'mobile', width: '390px' },
]

export default function TemplatePreviewPage() {
    const { slug } = useParams()
    const template = getTemplateBySlug(slug)
    const [viewport, setViewport] = useState('desktop')

    if (!template) {
        return (
            <div className={styles.page}>
                <GalleryNavbar />
                <main className={styles.emptyState}>
                    <h1>Template not found</h1>
                    <p>The requested template does not exist in the registry.</p>
                    <Link to="/" className={styles.primaryBtn}>
                        <GalleryIcon name="arrowLeft" size={16} />
                        Return to Template Gallery
                    </Link>
                </main>
            </div>
        )
    }

    const isAvailable = template.status === 'available' && template.path
    const activeViewport = VIEWPORTS.find((v) => v.id === viewport) || VIEWPORTS[0]
    const categoryObj = getCategoryByName(template.category)
    const categoryPath = categoryObj ? `/categories/${categoryObj.slug}` : '/'

    return (
        <div className={styles.page}>
            <GalleryNavbar />

            <main className={styles.container}>
                <Breadcrumbs
                    items={[
                        { label: 'Categories', to: '/' },
                        { label: template.category, to: categoryPath },
                        { label: template.shortName || template.name },
                    ]}
                />

                <div className={styles.topRow}>
                    <Link to={categoryPath} className={styles.backLink}>
                        <GalleryIcon name="arrowLeft" size={16} />
                        Back to {template.category}
                    </Link>
                    <span className={`${styles.badge} ${isAvailable ? styles.badgeLive : ''}`}>
                        {isAvailable ? 'Live Interactive Website' : 'Department Design Concept'}
                    </span>
                </div>

                <header className={styles.header}>
                    <div>
                        <p className={styles.category}>
                            {template.category} · {template.style}
                        </p>
                        <h1 className={styles.title}>{template.name}</h1>
                        <p className={styles.description}>{template.description}</p>
                    </div>

                    <div className={styles.headerActions}>
                        {isAvailable ? (
                            <Link to={template.path} className={styles.primaryBtn}>
                                Open fullscreen website
                                <GalleryIcon name="external" size={16} />
                            </Link>
                        ) : (
                            <Link to="/#contact" className={styles.primaryBtn}>
                                Build this for my business
                                <GalleryIcon name="arrowRight" size={16} />
                            </Link>
                        )}
                        <Link to="/#contact" className={styles.secondaryBtn}>
                            Request customisation
                        </Link>
                    </div>
                </header>

                {isAvailable ? (
                    <section className={styles.workspace} aria-label="Interactive device preview">
                        <div className={styles.toolbar}>
                            <div className={styles.deviceGroup} role="group" aria-label="Switch viewport size">
                                {VIEWPORTS.map((device) => (
                                    <button
                                        key={device.id}
                                        type="button"
                                        className={`${styles.deviceBtn} ${viewport === device.id ? styles.deviceBtnActive : ''}`}
                                        aria-pressed={viewport === device.id}
                                        onClick={() => setViewport(device.id)}
                                    >
                                        <GalleryIcon name={device.icon} size={16} />
                                        {device.label}
                                    </button>
                                ))}
                            </div>

                            <span className={styles.routeLabel}>{template.path}</span>
                        </div>

                        <div className={styles.canvas}>
                            <div
                                className={styles.frameShell}
                                style={{ maxWidth: activeViewport.width }}
                            >
                                <iframe
                                    src={`${template.path}?embed=1`}
                                    title={`${template.name} ${activeViewport.label} preview`}
                                    className={styles.iframe}
                                />
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className={styles.showcaseBanner} aria-label="Department visual preview">
                        <div className={styles.showcaseMedia}>
                            <img
                                src={template.previewImage}
                                alt={`${template.name} visual concept`}
                                className={styles.showcaseImg}
                            />
                        </div>
                        <div className={styles.showcaseContent}>
                            <p className={styles.showcaseEyebrow}>{template.category} · {template.style}</p>
                            <h2 className={styles.showcaseTitle}>
                                {template.previewHero?.headline || template.name}
                            </h2>
                            <p className={styles.showcaseText}>
                                {template.description} This design concept is ready to be customised and
                                built out for your business.
                            </p>
                            {template.highlights?.length > 0 && (
                                <ul className={styles.sectionList}>
                                    {template.highlights.map((feature) => (
                                        <li key={feature}>
                                            <GalleryIcon name="check" size={15} />
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </section>
                )}

                <section className={styles.detailsGrid} aria-label="Template specifications">
                    <div className={styles.detailCard}>
                        <h2 className={styles.detailTitle}>Included sections</h2>
                        <ul className={styles.sectionList}>
                            {template.sections.map((section) => (
                                <li key={section}>
                                    <GalleryIcon name="check" size={15} />
                                    {section}
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.detailCard}>
                        <h2 className={styles.detailTitle}>Customisable elements</h2>
                        <ul className={styles.sectionList}>
                            {template.highlights.map((item) => (
                                <li key={item}>
                                    <GalleryIcon name="sparkle" size={15} />
                                    {item}
                                </li>
                            ))}
                        </ul>

                        <div className={styles.metaBlock}>
                            <p className={styles.metaLabel}>Default colour palette</p>
                            <div className={styles.swatches}>
                                {template.colors.map((hex) => (
                                    <span key={hex} className={styles.swatchChip}>
                                        <span
                                            className={styles.swatchDot}
                                            style={{ background: hex }}
                                        />
                                        {hex}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.metaBlock}>
                            <p className={styles.metaLabel}>Typography</p>
                            <p className={styles.metaValue}>{template.typography}</p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    )
}
