import { useState } from 'react'
import { Link } from 'react-router-dom'
import studioConfig from '../data/studioConfig.js'
import GalleryIcon from './GalleryIcon.jsx'
import styles from './GalleryContact.module.css'

export default function GalleryContact({ selectedCategory }) {
    const [portfolioNotice, setPortfolioNotice] = useState(false)

    const whatsappHref = `https://wa.me/${studioConfig.whatsapp}?text=${encodeURIComponent(
        selectedCategory
            ? `Hi Divya, I saw your ${selectedCategory} website templates and would like to discuss a custom website for my business.`
            : 'Hi Divya, I explored your template showcase and would like to discuss a custom website for my business.',
    )}`

    return (
        <section id="contact" className={styles.section} aria-labelledby="contact-title">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.leftCol}>
                        <p className={styles.eyebrow}>Your next idea starts here</p>
                        <h2 id="contact-title" className={styles.title}>
                            Have a different
                            <br />
                            website in mind?
                        </h2>
                        <p className={styles.lead}>
                            Let&apos;s create a website experience that feels built around your business.
                        </p>

                        <Link
                            to={selectedCategory ? `/contact?category=${encodeURIComponent(selectedCategory)}` : '/contact'}
                            className={styles.ctaBtn}
                        >
                            Let&apos;s build yours
                            <GalleryIcon name="arrowUpRight" size={16} />
                        </Link>
                    </div>

                    <div className={styles.rightCol}>
                        <p className={styles.talkLabel}>Let&apos;s talk</p>

                        <ul className={styles.linkList}>
                            <li>
                                <a href={`mailto:${studioConfig.email}`} className={styles.linkRow}>
                                    <span className={styles.linkMeta}>
                                        <span className={styles.rowCaption}>Email me</span>
                                        <span className={styles.rowValue}>{studioConfig.email}</span>
                                    </span>
                                    <span className={styles.rowArrow} aria-hidden="true">
                                        <GalleryIcon name="arrowUpRight" size={16} />
                                    </span>
                                </a>
                            </li>

                            <li>
                                <a href={`tel:${studioConfig.phone.tel}`} className={styles.linkRow}>
                                    <span className={styles.linkMeta}>
                                        <span className={styles.rowCaption}>Call me</span>
                                        <span className={styles.rowValue}>{studioConfig.phone.display}</span>
                                    </span>
                                    <span className={styles.rowArrow} aria-hidden="true">
                                        <GalleryIcon name="arrowUpRight" size={16} />
                                    </span>
                                </a>
                            </li>

                            <li>
                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={styles.linkRow}
                                >
                                    <span className={styles.linkMeta}>
                                        <span className={styles.rowCaption}>WhatsApp</span>
                                        <span className={`${styles.rowValue} ${styles.whatsappText}`}>
                                            Chat on {studioConfig.phone.display}
                                        </span>
                                    </span>
                                    <span className={styles.rowArrow} aria-hidden="true">
                                        <GalleryIcon name="arrowUpRight" size={16} />
                                    </span>
                                </a>
                            </li>

                            <li>
                                {studioConfig.portfolioUrl ? (
                                    <a
                                        href={studioConfig.portfolioUrl}
                                        target="_blank"
                                        rel="noreferrer"
                                        className={styles.linkRow}
                                    >
                                        <span className={styles.linkMeta}>
                                            <span className={styles.rowCaption}>Explore more work</span>
                                            <span className={styles.rowValue}>{studioConfig.portfolioLabel}</span>
                                        </span>
                                        <span className={styles.rowArrow} aria-hidden="true">
                                            <GalleryIcon name="arrowUpRight" size={16} />
                                        </span>
                                    </a>
                                ) : (
                                    <button
                                        type="button"
                                        className={styles.linkRow}
                                        onClick={() => setPortfolioNotice((show) => !show)}
                                    >
                                        <span className={styles.linkMeta}>
                                            <span className={styles.rowCaption}>Explore more work</span>
                                            <span className={styles.rowValue}>
                                                {studioConfig.portfolioLabel}
                                                {portfolioNotice && (
                                                    <span className={styles.comingSoonTag}> · Coming soon</span>
                                                )}
                                            </span>
                                        </span>
                                        <span className={styles.rowArrow} aria-hidden="true">
                                            <GalleryIcon name="arrowUpRight" size={16} />
                                        </span>
                                    </button>
                                )}
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    )
}
