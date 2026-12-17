import styles from '../styles/sections.module.css'

export default function SectionHeading({ section }) {
    return (
        <div className={styles.heading}>
            <h2 id={`${section.id}-title`} className={styles.title}>
                {section.title}
            </h2>
            {section.subtitle && <p className={styles.subtitle}>{section.subtitle}</p>}
        </div>
    )
}