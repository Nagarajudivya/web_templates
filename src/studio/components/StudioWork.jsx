import { Link } from 'react-router-dom'
import { getTemplateBySlug } from '../../templates/registry.js'
import { EXISTING_WORK_SHOWCASE } from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioWork.module.css'

export default function StudioWork() {
    return (
        <section id="work" className={styles.section} aria-labelledby="work-heading">
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Our Work &amp; Live Demos</p>
                    <h2 id="work-heading" className={styles.title}>
                        Explore What We&apos;ve Built.
                    </h2>
                    <p className={styles.subtitle}>
                        Interactive concept websites engineered inside this workspace to demonstrate layout quality, responsive previews, and customization readiness.
                    </p>
                </div>

                <div className={styles.stack}>
                    {EXISTING_WORK_SHOWCASE.map((project, index) => {
                        const registryEntry = getTemplateBySlug(project.templateSlug)
                        const previewSrc = registryEntry?.previewImage
                        const reversed = index % 2 === 1

                        return (
                            <article
                                key={project.id}
                                className={`${styles.projectCard} ${reversed ? styles.projectReversed : ''}`}
                            >
                                <div className={styles.visualCol}>
                                    <div className={styles.deviceStage}>
                                        <div className={styles.desktopShot}>
                                            <div className={styles.shotLabel}>Desktop View</div>
                                            {previewSrc && (
                                                <img
                                                    src={previewSrc}
                                                    alt={`${project.title} desktop screenshot`}
                                                    loading="lazy"
                                                />
                                            )}
                                        </div>
                                        <div className={styles.mobileShot}>
                                            <div className={styles.shotLabel}>Mobile</div>
                                            {previewSrc && (
                                                <img
                                                    src={previewSrc}
                                                    alt={`${project.title} mobile screenshot`}
                                                    loading="lazy"
                                                />
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className={styles.infoCol}>
                                    <div className={styles.badges}>
                                        <span className={styles.conceptBadge}>{project.badge}</span>
                                        <span className={styles.industryTag}>{project.industry}</span>
                                    </div>

                                    <h3 className={styles.projectTitle}>{project.title}</h3>
                                    <p className={styles.projectDesc}>{project.description}</p>

                                    <ul className={styles.featureList}>
                                        {project.features.map((feat) => (
                                            <li key={feat}>
                                                <span className={styles.featIcon} aria-hidden="true">
                                                    <GalleryIcon name="check" size={13} />
                                                </span>
                                                {feat}
                                            </li>
                                        ))}
                                    </ul>

                                    <div className={styles.stackRow} aria-label="Technology stack">
                                        {project.stack.map((tech) => (
                                            <span key={tech} className={styles.stackPill}>
                                                {tech}
                                            </span>
                                        ))}
                                    </div>

                                    <div className={styles.actions}>
                                        <Link to={project.demoPath} className={styles.liveBtn}>
                                            Open Live Demo
                                            <GalleryIcon name="arrowUpRight" size={15} />
                                        </Link>
                                        <Link to={project.previewPath} className={styles.previewBtn}>
                                            Inspect Device Sizes
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
