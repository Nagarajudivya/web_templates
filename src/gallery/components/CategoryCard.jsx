import { Link } from 'react-router-dom'
import GalleryIcon from './GalleryIcon.jsx'
import styles from './CategoryCard.module.css'

export default function CategoryCard({ category, totalCount }) {
    const directWebsitePath = category.primaryDemoPath || `/categories/${category.slug}`
    const stylesGalleryPath = `/categories/${category.slug}`
    const { previewHero: hero, previewLayout } = category

    return (
        <li className={styles.card}>
            <Link
                to={directWebsitePath}
                className={styles.previewLink}
                aria-label={`Open ${category.name} live website`}
            >
                <div
                    className={`${styles.previewCanvas} ${styles[`layout_${previewLayout}`] || ''}`}
                    style={{
                        '--p-bg': hero.bg,
                        '--p-accent': hero.accent,
                        '--p-text': hero.text,
                    }}
                >
                    <div className={styles.miniHeader}>
                        <span className={styles.miniBrand}>{hero.brand}</span>
                        <div className={styles.miniNavRight}>
                            <span className={styles.miniNavLine} aria-hidden="true">
                                <span />
                                <span />
                                <span />
                            </span>
                            <span className={styles.miniNavCta}>{hero.cta}</span>
                        </div>
                    </div>

                    {previewLayout === 'full-bleed-dark' ? (
                        <>
                            <img
                                src={category.image}
                                alt={`${category.name} website preview`}
                                className={styles.fullBleedImg}
                                loading="lazy"
                            />
                            <div className={styles.fullBleedScrim} aria-hidden="true" />
                            <div className={styles.fullBleedContent}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnWhite}>{hero.cta}</span>
                                    <span className={styles.miniBtnGhost}>{hero.secondaryCta}</span>
                                </div>
                            </div>
                        </>
                    ) : previewLayout === 'split-dark' ? (
                        <div className={styles.splitDarkGrid}>
                            <div className={styles.splitCopy}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnAccent}>{hero.cta}</span>
                                    <span className={styles.miniBtnOutline}>{hero.secondaryCta}</span>
                                </div>
                            </div>
                            <div className={styles.splitMedia}>
                                <img
                                    src={category.image}
                                    alt={`${category.name} website preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ) : previewLayout === 'centered-light' ? (
                        <div className={styles.centeredWrap}>
                            <div className={styles.centeredCopy}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                            </div>
                            <div className={styles.centeredMedia}>
                                <img
                                    src={category.image}
                                    alt={`${category.name} website preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className={styles.splitArchGrid}>
                            <div className={styles.splitCopy}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnAccent}>{hero.cta}</span>
                                    <span className={styles.miniBtnOutline}>{hero.secondaryCta}</span>
                                </div>
                            </div>
                            <div className={styles.archMedia}>
                                <img
                                    src={category.image}
                                    alt={`${category.name} website preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </Link>

            <div className={styles.footerRow}>
                <div className={styles.textCol}>
                    <p className={styles.categoryTag}>{category.singular}</p>
                    <h3 className={styles.title}>
                        <Link to={directWebsitePath}>{category.name}</Link>
                    </h3>
                    <p className={styles.description}>{category.description}</p>

                    <div className={styles.actionRow}>
                        <Link to={directWebsitePath} className={styles.exploreLink}>
                            Explore live website
                            <GalleryIcon name="arrowUpRight" size={14} />
                        </Link>
                        {totalCount > 1 && (
                            <Link to={stylesGalleryPath} className={styles.stylesLink}>
                                All {totalCount} styles
                            </Link>
                        )}
                    </div>
                </div>

                <Link
                    to={directWebsitePath}
                    className={styles.arrowCircle}
                    aria-label={`Open ${category.name} website`}
                >
                    <GalleryIcon name="arrowUpRight" size={18} />
                </Link>
            </div>
        </li>
    )
}
