import { Link } from 'react-router-dom'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import UserBadge from './UserBadge.jsx'
import styles from './DemoTopBar.module.css'

export default function DemoTopBar({ templateName, category, categoryPath = '/', previewPath }) {
    return (
        <div className={styles.bar} role="region" aria-label="Template demo controls">
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Link to="/" className={styles.backLink}>
                        <GalleryIcon name="arrowLeft" size={15} />
                        Back to Home
                    </Link>
                    <span className={styles.divider} aria-hidden="true" />
                    <span className={styles.label}>
                        {category} · <strong>{templateName}</strong>
                    </span>
                </div>

                <div className={styles.actions}>
                    {categoryPath !== '/' && (
                        <Link to={categoryPath} className={styles.secondaryBtn}>
                            More {category} styles
                        </Link>
                    )}
                    {previewPath && (
                        <Link to={previewPath} className={styles.secondaryBtn}>
                            <GalleryIcon name="tablet" size={15} />
                            Device preview
                        </Link>
                    )}
                    <Link
                        to={category ? `/contact?category=${encodeURIComponent(category)}` : '/contact'}
                        className={styles.primaryBtn}
                    >
                        Customise this template
                    </Link>
                    <UserBadge compact />
                </div>
            </div>
        </div>
    )
}
