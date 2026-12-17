import Icon from './Icon.jsx'
import styles from '../styles/sections.module.css'

export default function Hero({ section, clinic }) {
    const { hero } = clinic

    return (
        <section id={section.id} className={styles.heroFull}>
            {hero.image && (
                <img
                    src={hero.image}
                    alt={hero.imageAlt || clinic.name}
                    className={styles.heroBgImg}
                />
            )}
            <div className={styles.heroOverlay} aria-hidden="true" />

            <div className={`${styles.container} ${styles.heroFullInner}`}>
                <div className={styles.heroContent}>
                    <div className={styles.heroEyebrowRow}>
                        <span className={styles.heroBadgePill}>
                            <Icon name="check" size={15} />
                            {hero.badge}
                        </span>
                        <p className={styles.heroEyebrowLight}>{hero.eyebrow}</p>
                    </div>

                    <h1 className={styles.heroTitleLight}>{hero.title}</h1>
                    <p className={styles.heroTextLight}>{hero.subtitle}</p>

                    <div className={styles.heroActions}>
                        <a href={`#${clinic.ctaTarget}`} className={`${styles.btn} ${styles.btnAccent}`}>
                            {hero.primaryCta}
                        </a>
                        <a href={`tel:${clinic.phone.tel}`} className={`${styles.btn} ${styles.btnGlass}`}>
                            <Icon name="phone" size={18} />
                            {hero.secondaryCta}
                        </a>
                    </div>

                    <dl className={styles.statsLight}>
                        {hero.stats.map((stat) => (
                            <div key={stat.label}>
                                <dt className={styles.statValueLight}>{stat.value}</dt>
                                <dd className={styles.statLabelLight}>{stat.label}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </section>
    )
}
