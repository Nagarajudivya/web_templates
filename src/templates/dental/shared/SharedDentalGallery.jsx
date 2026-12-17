import { useCallback, useState } from 'react'
import { CLINIC_GALLERY_ITEMS } from '../clinic-fresh/data/clinicGallery.js'
import GalleryLightbox from '../clinic-fresh/components/GalleryLightbox.jsx'
import styles from './SharedDentalGallery.module.css'

export default function SharedDentalGallery({
    id = 'gallery',
    eyebrow = 'Clinic Gallery',
    title = 'Inside Our Clinic',
    subtitle = 'Explore our treatment rooms, reception lounge, diagnostics, and patient care.',
    variant = 'warm',
    items = CLINIC_GALLERY_ITEMS,
    filters,
}) {
    const [activeFilter, setActiveFilter] = useState('All')
    const [lightboxIndex, setLightboxIndex] = useState(null)

    const filterTabs = filters || ['All', ...new Set(items.map((item) => item.category))]

    const visibleItems =
        activeFilter === 'All'
            ? items
            : items.filter((item) => item.category === activeFilter)

    const handleClose = useCallback(() => setLightboxIndex(null), [])
    const handleNext = useCallback(() => {
        setLightboxIndex((i) => (i === null ? 0 : (i + 1) % visibleItems.length))
    }, [visibleItems.length])
    const handlePrev = useCallback(() => {
        setLightboxIndex((i) =>
            i === null ? 0 : (i - 1 + visibleItems.length) % visibleItems.length,
        )
    }, [visibleItems.length])

    return (
        <section
            id={id}
            className={`${styles.section} ${styles[`variant_${variant}`] || ''}`}
            aria-labelledby={`${id}-title`}
        >
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>{eyebrow}</p>
                    <h2 id={`${id}-title`} className={styles.title}>{title}</h2>
                    <p className={styles.subtitle}>{subtitle}</p>
                </div>

                <div className={styles.filters} role="group" aria-label="Filter clinic gallery">
                    {filterTabs.map((filter) => (
                        <button
                            key={filter}
                            type="button"
                            className={`${styles.chip} ${activeFilter === filter ? styles.chipActive : ''}`}
                            aria-pressed={activeFilter === filter}
                            onClick={() => {
                                setActiveFilter(filter)
                                setLightboxIndex(null)
                            }}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <ul className={`${styles.grid} ${activeFilter !== 'All' ? styles.gridFiltered : ''}`}>
                    {visibleItems.map((item, idx) => (
                        <li
                            key={item.id}
                            className={`${styles.tile} ${activeFilter === 'All' && idx === 0 ? styles.tileFeatured : ''}`}
                        >
                            <button
                                type="button"
                                className={styles.trigger}
                                onClick={() => setLightboxIndex(idx)}
                                aria-label={`Enlarge ${item.title}`}
                            >
                                <img src={item.image} alt={item.alt} loading="lazy" className={styles.img} />
                                <div className={styles.scrim} aria-hidden="true" />
                                <span className={styles.tag}>{item.category}</span>
                                <div className={styles.caption}>
                                    <h3>{item.title}</h3>
                                    <p>{item.caption}</p>
                                </div>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <GalleryLightbox
                items={visibleItems}
                activeIndex={lightboxIndex}
                onClose={handleClose}
                onPrev={handlePrev}
                onNext={handleNext}
            />
        </section>
    )
}
