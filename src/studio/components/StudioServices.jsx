import { SERVICES_LIST } from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioServices.module.css'

export default function StudioServices({ onSelectService }) {
    return (
        <section id="services" className={styles.section} aria-labelledby="services-title">
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Our Capabilities</p>
                    <h2 id="services-title" className={styles.title}>
                        Focused Services for Local Businesses
                    </h2>
                    <p className={styles.subtitle}>
                        From fast template customization to full React &amp; Spring Boot solutions built around your workflow.
                    </p>
                </div>

                <ul className={styles.grid}>
                    {SERVICES_LIST.map((service) => (
                        <li key={service.id} className={styles.card}>
                            <div className={styles.iconBox} aria-hidden="true">
                                <GalleryIcon name={service.icon} size={20} />
                            </div>
                            <h3 className={styles.cardTitle}>{service.title}</h3>
                            <p className={styles.cardDesc}>{service.description}</p>
                            <a
                                href="#contact"
                                className={styles.ctaLink}
                                onClick={() => onSelectService?.(service.title)}
                            >
                                {service.cta}
                                <GalleryIcon name="arrowRight" size={14} />
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
