import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../shared/components/DemoTopBar.jsx'
import { themeToCssVars } from '../../shared/utils/themeToCssVars.js'
import DentalIcon from '../dental/shared/DentalIcon.jsx'
import { todayDateString, useAppointmentForm } from '../dental/shared/useAppointmentForm.js'
import styles from './DepartmentSite.module.css'

export default function DepartmentSiteApp({ config }) {
    const [searchParams] = useSearchParams()
    const isEmbedded = searchParams.get('embed') === '1'
    const [menuOpen, setMenuOpen] = useState(false)
    const [activeGalleryTag, setActiveGalleryTag] = useState('All')
    const [lightboxIndex, setLightboxIndex] = useState(null)

    const themeVars = themeToCssVars(config.theme)
    const variant = config.layoutVariant || 'full-bleed'
    const variantClass = styles[`variant_${variant}`] || ''

    const galleryTags = ['All', ...new Set(config.gallery.map((item) => item.category))]
    const visibleGallery =
        activeGalleryTag === 'All'
            ? config.gallery
            : config.gallery.filter((item) => item.category === activeGalleryTag)

    useEffect(() => {
        if (lightboxIndex === null) return undefined
        const onKey = (e) => {
            if (e.key === 'Escape') setLightboxIndex(null)
            if (e.key === 'ArrowRight') setLightboxIndex((i) => (i + 1) % visibleGallery.length)
            if (e.key === 'ArrowLeft') {
                setLightboxIndex((i) => (i - 1 + visibleGallery.length) % visibleGallery.length)
            }
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [lightboxIndex, visibleGallery.length])

    const activePhoto = lightboxIndex !== null ? visibleGallery[lightboxIndex] : null

    const {
        values,
        errors,
        submitted,
        whatsappLink,
        handleChange,
        handleSubmit,
        resetSubmitted,
    } = useAppointmentForm({ clinicName: config.name, whatsapp: config.whatsapp })

    return (
        <div className={`${styles.root} ${variantClass}`} style={themeVars} id="top">
            {!isEmbedded && (
                <DemoTopBar
                    templateName={config.name}
                    category={config.categoryName}
                    categoryPath={`/categories/${config.categorySlug}`}
                    previewPath={config.previewPath}
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label={`${config.name} navigation`}>
                    <a href="#top" className={styles.brand}>
                        <span className={styles.logoMark}>{config.name.charAt(0)}</span>
                        <span>{config.name}</span>
                    </a>

                    <button
                        type="button"
                        className={styles.menuBtn}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((o) => !o)}
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </button>

                    <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>{config.servicesNavLabel}</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
                        <li><a href="#team" onClick={() => setMenuOpen(false)}>{config.teamNavLabel}</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                        <li>
                            <a href="#enquiry" className={styles.navCta} onClick={() => setMenuOpen(false)}>
                                {config.ctaLabel}
                            </a>
                        </li>
                    </ul>
                </nav>
            </header>

            <main>
                {variant === 'split-editorial' ? (
                    <section className={styles.heroSplit}>
                        <div className={`${styles.container} ${styles.heroSplitGrid}`}>
                            <div className={styles.heroSplitCopy}>
                                <div className={styles.heroEyebrowRow}>
                                    <span className={styles.heroBadgeSoft}>{config.hero.badge}</span>
                                    <p className={styles.eyebrow}>{config.hero.eyebrow}</p>
                                </div>
                                <h1 className={styles.heroTitleEditorial}>{config.hero.title}</h1>
                                <p className={styles.heroSubtitleEditorial}>{config.hero.subtitle}</p>
                                <div className={styles.actions}>
                                    <a href="#enquiry" className={styles.primaryBtn}>{config.ctaLabel}</a>
                                    <a href={`tel:${config.phone.tel}`} className={styles.outlineBtn}>
                                        <DentalIcon name="phone" size={16} />
                                        {config.phone.display}
                                    </a>
                                </div>
                                <dl className={styles.statsGridDark}>
                                    {config.hero.stats.map((st) => (
                                        <div key={st.label}>
                                            <dt>{st.value}</dt>
                                            <dd>{st.label}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                            <div className={styles.heroArchMedia}>
                                <img src={config.hero.image} alt={config.hero.imageAlt} />
                            </div>
                        </div>
                    </section>
                ) : variant === 'dark-luxury' ? (
                    <section className={styles.heroLuxury}>
                        <div className={styles.container}>
                            <div className={styles.heroLuxuryHead}>
                                <p className={styles.eyebrow}>{config.hero.eyebrow} · {config.hero.badge}</p>
                                <h1 className={styles.heroTitleLight}>{config.hero.title}</h1>
                                <p className={styles.heroSubtitleLight}>{config.hero.subtitle}</p>
                                <div className={styles.actionsCenter}>
                                    <a href="#enquiry" className={styles.primaryBtn}>{config.ctaLabel}</a>
                                    <a href={`tel:${config.phone.tel}`} className={styles.glassBtn}>
                                        <DentalIcon name="phone" size={16} />
                                        {config.phone.display}
                                    </a>
                                </div>
                            </div>
                            <div className={styles.heroWideFrame}>
                                <img src={config.hero.image} alt={config.hero.imageAlt} />
                            </div>
                            <dl className={styles.statsGridLight}>
                                {config.hero.stats.map((st) => (
                                    <div key={st.label}>
                                        <dt>{st.value}</dt>
                                        <dd>{st.label}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </section>
                ) : variant === 'swiss-clinical' ? (
                    <section className={styles.heroSwiss}>
                        <div className={`${styles.container} ${styles.heroSwissGrid}`}>
                            <div className={styles.heroSwissLeft}>
                                <span className={styles.swissCode}>01 / {config.hero.badge}</span>
                                <h1 className={styles.heroTitleEditorial}>{config.hero.title}</h1>
                                <p className={styles.heroSubtitleEditorial}>{config.hero.subtitle}</p>
                                <div className={styles.actions}>
                                    <a href="#enquiry" className={styles.primaryBtn}>{config.ctaLabel}</a>
                                    <a href={`tel:${config.phone.tel}`} className={styles.outlineBtn}>
                                        <DentalIcon name="phone" size={16} />
                                        {config.phone.display}
                                    </a>
                                </div>
                            </div>
                            <div className={styles.heroSwissRight}>
                                <div className={styles.heroSwissImgBox}>
                                    <img src={config.hero.image} alt={config.hero.imageAlt} />
                                </div>
                                <dl className={styles.swissStats}>
                                    {config.hero.stats.map((st) => (
                                        <div key={st.label}>
                                            <dt>{st.value}</dt>
                                            <dd>{st.label}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </section>
                ) : (
                    <section className={styles.heroFull}>
                        {config.hero.image && (
                            <img
                                src={config.hero.image}
                                alt={config.hero.imageAlt}
                                className={styles.heroBgImg}
                            />
                        )}
                        <div className={styles.heroOverlay} aria-hidden="true" />

                        <div className={`${styles.container} ${styles.heroFullInner}`}>
                            <div className={styles.heroContent}>
                                <div className={styles.heroEyebrowRow}>
                                    <span className={styles.heroBadgePill}>{config.hero.badge}</span>
                                    <p className={styles.eyebrowLight}>{config.hero.eyebrow}</p>
                                </div>
                                <h1 className={styles.heroTitleLight}>{config.hero.title}</h1>
                                <p className={styles.heroSubtitleLight}>{config.hero.subtitle}</p>

                                <div className={styles.actions}>
                                    <a href="#enquiry" className={styles.primaryBtnLight}>{config.ctaLabel}</a>
                                    <a href={`tel:${config.phone.tel}`} className={styles.glassBtn}>
                                        <DentalIcon name="phone" size={16} />
                                        {config.phone.display}
                                    </a>
                                </div>

                                <dl className={styles.statsGridLight}>
                                    {config.hero.stats.map((st) => (
                                        <div key={st.label}>
                                            <dt>{st.value}</dt>
                                            <dd>{st.label}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </div>
                        </div>
                    </section>
                )}

                <section id="about" className={styles.section}>
                    <div className={`${styles.container} ${styles.aboutGrid}`}>
                        <div className={styles.aboutMedia}>
                            <img src={config.about.image} alt={config.about.imageAlt} />
                        </div>
                        <div>
                            <p className={styles.eyebrow}>About Us</p>
                            <h2 className={styles.sectionTitle}>{config.about.title}</h2>
                            {config.about.paragraphs.map((p) => (
                                <p key={p} className={styles.bodyText}>{p}</p>
                            ))}
                            <ul className={styles.highlightsList}>
                                {config.about.highlights.map((item) => (
                                    <li key={item}>
                                        <span className={styles.checkBadge}>
                                            <DentalIcon name="check" size={14} />
                                        </span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section id="services" className={`${styles.section} ${styles.surfaceSection}`}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>{config.servicesEyebrow}</p>
                            <h2 className={styles.sectionTitle}>{config.servicesTitle}</h2>
                        </div>
                        <ul className={styles.grid3}>
                            {config.services.map((s, idx) => {
                                const cardImage = s.image || config.gallery[idx % config.gallery.length]?.image
                                return (
                                    <li key={s.title} className={styles.serviceCard}>
                                        {cardImage && (
                                            <div className={styles.serviceMedia}>
                                                <img src={cardImage} alt={s.title} loading="lazy" />
                                                <span className={styles.serviceIconPill}>
                                                    <DentalIcon name={s.icon || 'check'} size={18} />
                                                </span>
                                            </div>
                                        )}
                                        <div className={styles.serviceBody}>
                                            <h3>{s.title}</h3>
                                            <p>{s.description}</p>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                </section>

                <section id="gallery" className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Visual Tour</p>
                            <h2 className={styles.sectionTitle}>{config.galleryTitle}</h2>
                        </div>

                        <div className={styles.filterRow} role="group" aria-label="Filter gallery images">
                            {galleryTags.map((tag) => (
                                <button
                                    key={tag}
                                    type="button"
                                    className={`${styles.filterChip} ${activeGalleryTag === tag ? styles.filterChipActive : ''}`}
                                    aria-pressed={activeGalleryTag === tag}
                                    onClick={() => {
                                        setActiveGalleryTag(tag)
                                        setLightboxIndex(null)
                                    }}
                                >
                                    {tag}
                                </button>
                            ))}
                        </div>

                        <ul className={styles.grid3}>
                            {visibleGallery.map((item, idx) => (
                                <li key={item.title} className={styles.galleryCard}>
                                    <button
                                        type="button"
                                        className={styles.galleryBtn}
                                        onClick={() => setLightboxIndex(idx)}
                                    >
                                        <div className={styles.galleryImgBox}>
                                            <img src={item.image} alt={item.alt} loading="lazy" />
                                            <span className={styles.galleryTag}>{item.category}</span>
                                        </div>
                                        <div className={styles.galleryText}>
                                            <h3>{item.title}</h3>
                                            <p>{item.caption}</p>
                                        </div>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="team" className={`${styles.section} ${styles.surfaceSection}`}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>{config.teamEyebrow}</p>
                            <h2 className={styles.sectionTitle}>{config.teamTitle}</h2>
                        </div>
                        <ul className={styles.grid3}>
                            {config.team.map((member) => (
                                <li key={member.name} className={styles.teamCard}>
                                    <div className={styles.avatar}>
                                        {member.name
                                            .replace(/^Dr\.?\s+/i, '')
                                            .split(' ')
                                            .map((p) => p.charAt(0))
                                            .slice(0, 2)
                                            .join('')}
                                    </div>
                                    <h3>{member.name}</h3>
                                    <p className={styles.role}>{member.role}</p>
                                    <p className={styles.meta}>{member.detail}</p>
                                    <p className={styles.bodyText}>{member.bio}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Feedback</p>
                            <h2 className={styles.sectionTitle}>{config.testimonialsTitle}</h2>
                        </div>
                        <div className={styles.grid3}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.card}>
                                    <p className={styles.quote}>&ldquo;{t.text}&rdquo;</p>
                                    <footer className={styles.meta}>
                                        <strong>{t.name}</strong> · {t.context}
                                    </footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="enquiry" className={styles.enquiryBanner}>
                    {config.about.image && (
                        <img
                            src={config.about.image}
                            alt={config.about.imageAlt}
                            className={styles.enquiryBgImg}
                            loading="lazy"
                        />
                    )}
                    <div className={styles.enquiryOverlay} aria-hidden="true" />

                    <div className={`${styles.container} ${styles.enquiryInner} ${styles.bookingGrid}`}>
                        <div id="contact" className={styles.enquiryInfoCard}>
                            <p className={styles.eyebrowLight}>Get In Touch</p>
                            <h2 className={styles.sectionTitleLight}>{config.enquiryTitle}</h2>
                            <p className={styles.bodyTextLight}>{config.enquiryIntro}</p>
                            <div className={styles.contactBoxLight}>
                                <p>
                                    <strong>Address:</strong> {config.address}{' '}
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.address)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ color: '#ffffff', textDecoration: 'underline', marginLeft: '0.35rem', fontSize: '0.9em' }}
                                    >
                                        Open in Google Maps
                                    </a>
                                </p>
                                <p><strong>Phone:</strong> <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a></p>
                                <p><strong>Email:</strong> <a href={`mailto:${config.email}`}>{config.email}</a></p>
                                <div className={styles.hoursListLight}>
                                    {config.hours.map((row) => (
                                        <div key={row.days}>
                                            <span>{row.days}</span>
                                            <span>{row.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.formBox}>
                            {submitted ? (
                                <div role="status">
                                    <h3>Enquiry Ready for {submitted.name}</h3>
                                    <p className={styles.bodyText}>
                                        Frontend validation succeeded. Send your details directly via WhatsApp.
                                    </p>
                                    <div className={styles.actions}>
                                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.primaryBtn}>
                                            <DentalIcon name="whatsapp" size={16} />
                                            Send on WhatsApp
                                        </a>
                                        <button type="button" className={styles.outlineBtn} onClick={resetSubmitted}>
                                            New enquiry
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className={styles.field}>
                                        <label htmlFor="field-name">Full Name *</label>
                                        <input id="field-name" name="name" type="text" value={values.name} onChange={handleChange} />
                                        {errors.name && <span className={styles.error}>{errors.name}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-phone">Phone / WhatsApp *</label>
                                        <input id="field-phone" name="phone" type="tel" value={values.phone} onChange={handleChange} />
                                        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-service">Topic / Service *</label>
                                        <select id="field-service" name="service" value={values.service} onChange={handleChange}>
                                            <option value="">Choose option</option>
                                            {config.services.map((s) => (
                                                <option key={s.title} value={s.title}>{s.title}</option>
                                            ))}
                                        </select>
                                        {errors.service && <span className={styles.error}>{errors.service}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-date">Preferred Date</label>
                                        <input id="field-date" name="date" type="date" min={todayDateString()} value={values.date} onChange={handleChange} />
                                        {errors.date && <span className={styles.error}>{errors.date}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-message">Message (optional)</label>
                                        <textarea id="field-message" name="message" rows="3" value={values.message} onChange={handleChange} />
                                    </div>
                                    <button type="submit" className={styles.primaryBtn}>{config.ctaLabel}</button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <footer className={styles.footer}>
                <div className={`${styles.container} ${styles.footerInner}`}>
                    <div>
                        <p className={styles.footerBrand}>{config.name}</p>
                        <p>{config.tagline}</p>
                    </div>
                    <p>© {new Date().getFullYear()} {config.name}. Fictional business demo.</p>
                </div>
            </footer>

            {activePhoto && (
                <div
                    className={styles.lightboxBackdrop}
                    role="dialog"
                    aria-modal="true"
                    aria-label={activePhoto.title}
                    onClick={() => setLightboxIndex(null)}
                >
                    <div className={styles.lightboxModal} onClick={(e) => e.stopPropagation()}>
                        <div className={styles.lightboxTop}>
                            <span>{lightboxIndex + 1} / {visibleGallery.length} · {activePhoto.category}</span>
                            <button type="button" className={styles.lightboxBtn} onClick={() => setLightboxIndex(null)}>
                                Close
                            </button>
                        </div>
                        <img src={activePhoto.image} alt={activePhoto.alt} className={styles.lightboxImg} />
                        <div className={styles.lightboxFooter}>
                            <div>
                                <h3>{activePhoto.title}</h3>
                                <p>{activePhoto.caption}</p>
                            </div>
                            <div className={styles.lightboxActions}>
                                <button
                                    type="button"
                                    className={styles.lightboxBtn}
                                    onClick={() => setLightboxIndex((lightboxIndex - 1 + visibleGallery.length) % visibleGallery.length)}
                                >
                                    Prev
                                </button>
                                <button
                                    type="button"
                                    className={styles.lightboxBtn}
                                    onClick={() => setLightboxIndex((lightboxIndex + 1) % visibleGallery.length)}
                                >
                                    Next
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
