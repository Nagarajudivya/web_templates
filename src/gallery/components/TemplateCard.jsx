import { Link } from 'react-router-dom'
import GalleryIcon from './GalleryIcon.jsx'
import styles from './TemplateCard.module.css'

export default function TemplateCard({ template, showPreviewAction = false }) {
    const livePath = template.path || template.previewPath
    const { previewHero: hero, previewLayout } = template

    return (
        <li className={styles.card}>
            <Link
                to={livePath}
                className={styles.previewLink}
                aria-label={`Open ${template.name} live website`}
            >
                <div
                    className={`${styles.previewCanvas} ${styles[`layout_${previewLayout}`] || ''}`}
                    style={{
                        '--p-bg': hero.bg,
                        '--p-accent': hero.accent,
                        '--p-text': hero.text,
                    }}
                >
                    <div className={styles.miniTopBar}>
                        <span className={styles.miniBrand}>{hero.brand}</span>
                        <span className={styles.miniNavDots} aria-hidden="true">
                            <span />
                            <span />
                            <span />
                        </span>
                    </div>

                    {previewLayout === 'full-bleed-dark' ? (
                        <>
                            <img
                                src={template.previewImage}
                                alt={`${template.name} preview`}
                                className={styles.fullBleedImg}
                                loading="lazy"
                            />
                            <div className={styles.fullBleedScrim} aria-hidden="true" />
                            <div className={styles.fullBleedContent}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnPrimary}>{hero.cta}</span>
                                    <span className={styles.miniBtnGhost}>{hero.secondaryCta}</span>
                                </div>
                            </div>
                        </>
                    ) : previewLayout === 'centered-light' ? (
                        <div className={styles.centeredWrap}>
                            <div className={styles.centeredCopy}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                            </div>
                            <div className={styles.centeredMedia}>
                                <img
                                    src={template.previewImage}
                                    alt={`${template.name} preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ) : previewLayout === 'split-dark' ? (
                        <div className={styles.splitDarkGrid}>
                            <div className={styles.splitCopy}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnPrimary}>{hero.cta}</span>
                                </div>
                            </div>
                            <div className={styles.splitDarkMedia}>
                                <img
                                    src={template.previewImage}
                                    alt={`${template.name} preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ) : previewLayout === 'swiss-grid' ? (
                        <div className={styles.swissWrap}>
                            <div className={styles.swissLeft}>
                                <p className={styles.miniEyebrow}>{hero.eyebrow}</p>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnPrimary}>{hero.cta}</span>
                                </div>
                            </div>
                            <div className={styles.swissRight}>
                                <img
                                    src={template.previewImage}
                                    alt={`${template.name} preview`}
                                    className={styles.coverImg}
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    ) : previewLayout === 'tech-glow' ? (
                        <div className={styles.techWrap}>
                            <div className={styles.techLeft}>
                                <span className={styles.techPill}>{hero.eyebrow}</span>
                                <p className={styles.miniHeadline}>{hero.headline}</p>
                                <div className={styles.miniBtnRow}>
                                    <span className={styles.miniBtnPrimary}>{hero.cta}</span>
                                </div>
                            </div>
                            <div className={styles.techMedia}>
                                <img
                                    src={template.previewImage}
                                    alt={`${template.name} preview`}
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
                                    <span className={styles.miniBtnPrimary}>{hero.cta}</span>
                                    <span className={styles.miniBtnOutline}>{hero.secondaryCta}</span>
                                </div>
                            </div>
                            <div className={styles.archMedia}>
                                <img
                                    src={template.previewImage}
                                    alt={`${template.name} preview`}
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
                    <p className={styles.categoryTag}>{template.category}</p>
                    <h3 className={styles.title}>
                        <Link to={livePath} className={styles.titleLink}>
                            {template.name}
                        </Link>
                    </h3>
                    <p className={styles.description}>{template.description}</p>

                    <div className={styles.actionRow}>
                        <Link to={livePath} className={styles.exploreLink}>
                            Explore live website
                            <GalleryIcon name="arrowUpRight" size={14} />
                        </Link>
                        {showPreviewAction && template.previewPath && (
                            <Link to={template.previewPath} className={styles.previewLinkBtn}>
                                <GalleryIcon name="eye" size={14} />
                                Device preview
                            </Link>
                        )}
                    </div>
                </div>

                <Link
                    to={livePath}
                    className={styles.arrowCircle}
                    aria-label={`Open ${template.name} website`}
                >
                    <GalleryIcon name="arrowUpRight" size={18} />
                </Link>
            </div>
        </li>
    )
}
