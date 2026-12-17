import { useEffect } from 'react'
import Icon from './Icon.jsx'
import styles from './Gallery.module.css'

export default function GalleryLightbox({
    items,
    activeIndex,
    onClose,
    onPrev,
    onNext,
}) {
    const activeItem = activeIndex !== null ? items[activeIndex] : null

    useEffect(() => {
        if (activeIndex === null) return undefined

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                onClose()
            } else if (event.key === 'ArrowRight') {
                onNext()
            } else if (event.key === 'ArrowLeft') {
                onPrev()
            }
        }

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        window.addEventListener('keydown', handleKeyDown)

        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [activeIndex, onClose, onNext, onPrev])

    if (!activeItem) return null

    return (
        <div
            className={styles.lightboxBackdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-title"
            onClick={onClose}
        >
            <div className={styles.lightboxModal} onClick={(e) => e.stopPropagation()}>
                <div className={styles.lightboxTop}>
                    <div className={styles.lightboxMeta}>
                        <span className={styles.lightboxBadge}>{activeItem.category}</span>
                        <span className={styles.lightboxCount}>
                            {activeIndex + 1} of {items.length}
                        </span>
                    </div>

                    <button
                        type="button"
                        className={styles.lightboxClose}
                        onClick={onClose}
                        aria-label="Close gallery viewer"
                    >
                        Close (Esc)
                    </button>
                </div>

                <div className={styles.lightboxStage}>
                    <img
                        src={activeItem.image}
                        alt={activeItem.alt}
                        className={styles.lightboxImg}
                    />
                </div>

                <div className={styles.lightboxFooter}>
                    <div>
                        <h3 id="lightbox-title" className={styles.lightboxTitle}>
                            {activeItem.title}
                        </h3>
                        <p className={styles.lightboxCaption}>{activeItem.caption}</p>
                    </div>

                    {items.length > 1 && (
                        <div className={styles.lightboxNav}>
                            <button
                                type="button"
                                className={styles.lightboxNavBtn}
                                onClick={onPrev}
                                aria-label="Previous clinic photo"
                            >
                                ← Previous
                            </button>
                            <button
                                type="button"
                                className={styles.lightboxNavBtn}
                                onClick={onNext}
                                aria-label="Next clinic photo"
                            >
                                Next <Icon name="arrow" size={15} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
