import { useCallback, useState } from 'react'
import SectionHeading from './SectionHeading.jsx'
import GalleryLightbox from './GalleryLightbox.jsx'
import sectionStyles from '../styles/sections.module.css'
import styles from './Gallery.module.css'

export default function Gallery({ section, clinic }) {
    const { filters, items } = clinic.gallery
    const [activeFilter, setActiveFilter] = useState('All')
    const [lightboxIndex, setLightboxIndex] = useState(null)

    const visibleItems =
        activeFilter === 'All'
            ? items
            : items.filter((item) => item.category === activeFilter)

    const handleClose = useCallback(() => setLightboxIndex(null), [])

    const handleNext = useCallback(() => {
        setLightboxIndex((index) =>
            index === null ? 0 : (index + 1) % visibleItems.length,
        )
    }, [visibleItems.length])

    const handlePrev = useCallback(() => {
        setLightboxIndex((index) =>
            index === null ? 0 : (index - 1 + visibleItems.length) % visibleItems.length,
        )
    }, [visibleItems.length])

    const filterCount = (filterName) => {
        if (filterName === 'All') return items.length
        return items.filter((item) => item.category === filterName).length
    }

    return (
        <section
            id={section.id}
            className={sectionStyles.section}
            aria-labelledby={`${section.id}-title`}
        >
            <div className={sectionStyles.container}>
                <SectionHeading section={section} />

                <div
                    className={styles.filters}
                    role="group"
                    aria-label="Filter clinic gallery images"
                >
                    {filters.map((filter) => {
                        const isSelected = activeFilter === filter
                        return (
                            <button
                                key={filter}
                                type="button"
                                className={`${styles.chip} ${isSelected ? styles.chipActive : ''}`}
                                aria-pressed={isSelected}
                                onClick={() => {
                                    setActiveFilter(filter)
                                    setLightboxIndex(null)
                                }}
                            >
                                <span>{filter}</span>
                                <span className={styles.chipCount}>{filterCount(filter)}</span>
                            </button>
                        )
                    })}
                </div>

                <ul
                    className={`${styles.bentoGrid} ${
                        activeFilter !== 'All' ? styles.bentoFiltered : ''
                    }`}
                >
                    {visibleItems.map((item, idx) => {
                        const isFeatured = activeFilter === 'All' && idx === 0
                        return (
                            <li
                                key={item.id}
                                className={`${styles.tile} ${isFeatured ? styles.tileFeatured : ''}`}
                            >
                                <button
                                    type="button"
                                    className={`${styles.tileTrigger} ${
                                        isFeatured ? styles.tileTriggerFeatured : ''
                                    }`}
                                    onClick={() => setLightboxIndex(idx)}
                                    aria-label={`Open full view of ${item.title}`}
                                >
                                    <div className={styles.tileMedia}>
                                        <img
                                            src={item.image}
                                            alt={item.alt}
                                            loading="lazy"
                                            className={styles.tileImg}
                                        />
                                        {isFeatured && (
                                            <div className={styles.tileScrim} aria-hidden="true" />
                                        )}

                                        <div className={styles.tileTop}>
                                            <span className={styles.tileCategory}>
                                                {item.category}
                                            </span>
                                            <span className={styles.zoomHint} aria-hidden="true">
                                                View +
                                            </span>
                                        </div>
                                    </div>

                                    <div className={styles.tileCaption}>
                                        <h3 className={styles.tileTitle}>{item.title}</h3>
                                        <p className={styles.tileDesc}>{item.caption}</p>
                                    </div>
                                </button>
                            </li>
                        )
                    })}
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
