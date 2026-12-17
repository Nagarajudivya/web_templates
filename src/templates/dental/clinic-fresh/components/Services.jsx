import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

export default function Services({ section, clinic }) {
    return (
        <section id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <ul className={styles.grid}>
                    {clinic.services.map((service) => (
                        <li key={service.title} className={styles.serviceCard}>
                            {service.image && (
                                <div className={styles.serviceMedia}>
                                    <img
                                        src={service.image}
                                        alt={service.alt || service.title}
                                        className={styles.serviceImg}
                                        loading="lazy"
                                    />
                                </div>
                            )}
                            <div className={styles.serviceBody}>
                                {!service.image && (
                                    <span className={styles.iconBox}>
                                        <Icon name={service.icon} size={26} />
                                    </span>
                                )}
                                <h3 className={styles.cardTitle}>{service.title}</h3>
                                <p className={styles.cardText}>{service.description}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
