import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

export default function WhyChooseUs({ section, clinic }) {
    const showcase = clinic.whyShowcase

    return (
        <section id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <div className={styles.whySplit}>
                    {showcase && (
                        <div className={styles.whyVisualCol}>
                            <div className={styles.whyPrimaryPhoto}>
                                <img
                                    src={showcase.primaryImage}
                                    alt={showcase.primaryAlt}
                                    className={styles.aboutImg}
                                    loading="lazy"
                                />
                                <span className={styles.whyPhotoBadge}>{showcase.badge}</span>
                            </div>
                            {showcase.secondaryImage && (
                                <div className={styles.whySecondaryPhoto}>
                                    <img
                                        src={showcase.secondaryImage}
                                        alt={showcase.secondaryAlt}
                                        className={styles.aboutImg}
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </div>
                    )}

                    <ul className={styles.whyGrid}>
                        {clinic.why.map((item) => (
                            <li key={item.title} className={styles.card}>
                                <span className={styles.iconBox}>
                                    <Icon name={item.icon} size={24} />
                                </span>
                                <h3 className={styles.cardTitle}>{item.title}</h3>
                                <p className={styles.cardText}>{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
