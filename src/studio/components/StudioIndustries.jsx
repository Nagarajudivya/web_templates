import { Link } from 'react-router-dom'
import { getCategoryBySlug } from '../../gallery/data/categories.js'
import { INDUSTRIES_LIST } from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioIndustries.module.css'

export default function StudioIndustries() {
    return (
        <section id="industries" className={styles.section} aria-labelledby="industries-title">
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Industries We Serve</p>
                    <h2 id="industries-title" className={styles.title}>
                        Websites Designed for Different Industries.
                    </h2>
                    <p className={styles.subtitle}>
                        Initially focused on Dental Clinics and Schools, with dedicated template experiences ready across healthcare, education, hospitality, and dining.
                    </p>
                </div>

                <ul className={styles.grid}>
                    {INDUSTRIES_LIST.map((ind) => {
                        const catMeta = getCategoryBySlug(ind.categorySlug)
                        return (
                            <li
                                key={ind.id}
                                className={`${styles.card} ${ind.featured ? styles.cardFeatured : ''}`}
                            >
                                <Link to={`/categories/${ind.categorySlug}`} className={styles.cardLink}>
                                    <div className={styles.mediaWrap}>
                                        {catMeta?.image && (
                                            <img
                                                src={catMeta.image}
                                                alt={`${ind.name} website preview`}
                                                loading="lazy"
                                            />
                                        )}
                                        <div className={styles.scrim} aria-hidden="true" />
                                        <div className={styles.badgeRow}>
                                            <span className={styles.iconPill} aria-hidden="true">
                                                <GalleryIcon name={ind.icon} size={15} />
                                            </span>
                                            {ind.featured && (
                                                <span className={styles.featuredTag}>Primary Focus</span>
                                            )}
                                        </div>
                                    </div>

                                    <div className={styles.body}>
                                        <div className={styles.topRow}>
                                            <h3 className={styles.cardTitle}>{ind.name}</h3>
                                            <span className={styles.countTag}>{ind.templateCountLabel}</span>
                                        </div>
                                        <p className={styles.summary}>{ind.summary}</p>
                                        <span className={styles.exploreRow}>
                                            Browse {ind.name} templates
                                            <GalleryIcon name="arrowUpRight" size={14} />
                                        </span>
                                    </div>
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </div>
        </section>
    )
}
