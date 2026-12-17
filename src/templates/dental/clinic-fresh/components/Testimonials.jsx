import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

export default function Testimonials({ section, clinic }) {
    return (
        <section id={section.id} className={`${styles.section} ${styles.testimonialsBand}`} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <ul className={styles.grid}>
                    {clinic.testimonials.map((item) => (
                        <li key={item.name} className={`${styles.card} ${styles.quoteCard}`}>
                            <span className={styles.quoteMark} aria-hidden="true">“</span>
                            <figure className={styles.quote}>
                                <div className={styles.stars} role="img" aria-label={`${item.rating} out of 5 stars`}>
                                    {Array.from({ length: item.rating }, (_, i) => (
                                        <Icon key={i} name="star" size={18} filled />
                                    ))}
                                </div>
                                <blockquote className={styles.blockquote}>{item.text}</blockquote>
                                <figcaption className={styles.quoteFooter}>
                                    <strong>{item.name}</strong>
                                    <span className={styles.doctorMeta}> · {item.treatment}</span>
                                </figcaption>
                            </figure>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}
