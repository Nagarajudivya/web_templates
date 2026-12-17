import { Link } from 'react-router-dom'
import {
    INDUSTRIES_LIST,
    SERVICES_LIST,
    STUDIO_IDENTITY,
    STUDIO_NAV_LINKS,
} from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioFooter.module.css'

export default function StudioFooter() {
    const whatsappHref = `https://wa.me/${STUDIO_IDENTITY.whatsappNumber}?text=${encodeURIComponent(
        'Hi LocalCraft Studio, I visited your portfolio and would like to discuss a website.',
    )}`

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.topGrid}>
                    <div className={styles.brandCol}>
                        <div className={styles.brandRow}>
                            <span className={styles.logoMark} aria-hidden="true">
                                <GalleryIcon name="sparkle" size={16} />
                            </span>
                            <div>
                                <p className={styles.brandName}>{STUDIO_IDENTITY.name}</p>
                                <p className={styles.tagline}>{STUDIO_IDENTITY.tagline}</p>
                            </div>
                        </div>
                        <p className={styles.desc}>{STUDIO_IDENTITY.description}</p>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>Navigation</h3>
                        <ul>
                            {STUDIO_NAV_LINKS.map((item) => (
                                <li key={item.href}>
                                    <a href={item.href}>{item.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>Services</h3>
                        <ul>
                            {SERVICES_LIST.map((service) => (
                                <li key={service.id}>
                                    <a href="#services">{service.title}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className={styles.linkCol}>
                        <h3>Industries</h3>
                        <ul>
                            {INDUSTRIES_LIST.map((ind) => (
                                <li key={ind.id}>
                                    <Link to={`/categories/${ind.categorySlug}`}>{ind.name}</Link>
                                </li>
                            ))}
                        </ul>

                        <div className={styles.directContact}>
                            <a href={`mailto:${STUDIO_IDENTITY.email}`}>{STUDIO_IDENTITY.email}</a>
                            <a href={whatsappHref} target="_blank" rel="noreferrer" className={styles.waLink}>
                                WhatsApp: {STUDIO_IDENTITY.phoneDisplay}
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottomBar}>
                    <p>© 2026 {STUDIO_IDENTITY.name}. All rights reserved.</p>
                    <p>{STUDIO_IDENTITY.region}</p>
                </div>
            </div>
        </footer>
    )
}
