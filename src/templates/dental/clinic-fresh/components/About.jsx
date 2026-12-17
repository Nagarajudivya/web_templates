import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

export default function About({ section, clinic }) {
    const { about } = clinic

    return (
        <section id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <div className={styles.aboutGrid}>
                    {about.image ? (
                        <div className={styles.aboutCollage}>
                            <div className={styles.aboutMediaPrimary}>
                                <img
                                    src={about.image}
                                    alt={about.imageAlt || `${clinic.name} reception`}
                                    className={styles.aboutImg}
                                    loading="lazy"
                                />
                            </div>
                            {about.secondaryImage && (
                                <div className={styles.aboutMediaSecondary}>
                                    <img
                                        src={about.secondaryImage}
                                        alt={about.secondaryAlt || `${clinic.name} treatment room`}
                                        className={styles.aboutImg}
                                        loading="lazy"
                                    />
                                </div>
                            )}
                        </div>
                    ) : null}

                    <div>
                        {about.paragraphs.map((text) => (
                            <p key={text} className={styles.bodyText}>
                                {text}
                            </p>
                        ))}

                        <ul className={styles.checkList}>
                            {about.highlights.map((item) => (
                                <li key={item}>
                                    <span className={styles.checkIcon}>
                                        <Icon name="check" size={16} />
                                    </span>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
