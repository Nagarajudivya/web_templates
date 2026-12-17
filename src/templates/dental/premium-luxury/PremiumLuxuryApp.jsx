import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import DentalIcon from '../shared/DentalIcon.jsx'
import SharedDentalGallery from '../shared/SharedDentalGallery.jsx'
import { todayDateString, useAppointmentForm } from '../shared/useAppointmentForm.js'
import config from './config.js'
import styles from './PremiumLuxury.module.css'

const SERVICE_GROUPS = ['All', 'Cosmetic', 'Restorative', 'Preventive']

export default function PremiumLuxuryApp() {
    const [searchParams] = useSearchParams()
    const isEmbedded = searchParams.get('embed') === '1'
    const [activeGroup, setActiveGroup] = useState('All')
    const [menuOpen, setMenuOpen] = useState(false)

    const {
        values,
        errors,
        submitted,
        whatsappLink,
        handleChange,
        handleSubmit,
        resetSubmitted,
    } = useAppointmentForm({ clinicName: config.name, whatsapp: config.whatsapp })

    const filteredServices =
        activeGroup === 'All'
            ? config.services
            : config.services.filter((item) => item.group === activeGroup)

    return (
        <div className={styles.root} id="top">
            {!isEmbedded && (
                <DemoTopBar
                    templateName="Premium & Luxury"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/dental-premium"
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label="Primary navigation">
                    <a href="#top" className={styles.brand}>
                        <span className={styles.monogram}>A</span>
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
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>Atelier</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>Treatments</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
                        <li><a href="#doctors" onClick={() => setMenuOpen(false)}>Specialists</a></li>
                        <li><a href="#reviews" onClick={() => setMenuOpen(false)}>Stories</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Visit</a></li>
                        <li>
                            <a href="#appointment" className={styles.navCta} onClick={() => setMenuOpen(false)}>
                                Book Consultation
                            </a>
                        </li>
                    </ul>
                </nav>
            </header>

            <main>
                <section className={styles.hero}>
                    <div className={`${styles.container} ${styles.heroGrid}`}>
                        <div className={styles.heroCopy}>
                            <p className={styles.eyebrow}>{config.hero.eyebrow}</p>
                            <h1 className={styles.heroTitle}>{config.hero.title}</h1>
                            <p className={styles.heroSubtitle}>{config.hero.subtitle}</p>
                            <div className={styles.heroActions}>
                                <a href="#appointment" className={styles.goldBtn}>
                                    {config.hero.primaryCta}
                                </a>
                                <a href={`tel:${config.phone.tel}`} className={styles.ghostBtn}>
                                    <DentalIcon name="phone" size={16} />
                                    {config.hero.secondaryCta}
                                </a>
                            </div>

                            <dl className={styles.heroStats}>
                                {config.hero.highlights.map((item) => (
                                    <div key={item.label}>
                                        <dt>{item.value}</dt>
                                        <dd>{item.label}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>

                        <div className={styles.heroFrame}>
                            <img
                                src={config.hero.heroImage}
                                alt={config.hero.heroAlt}
                                className={styles.heroImg}
                            />
                        </div>
                    </div>
                </section>

                <section id="about" className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.aboutGrid}>
                            <div className={styles.aboutPhotoWrap}>
                                <img
                                    src={config.about.image}
                                    alt={config.about.imageAlt}
                                    className={styles.aboutImg}
                                />
                            </div>
                            <div>
                                <p className={styles.eyebrow}>Our Philosophy</p>
                                <h2 className={styles.sectionTitle}>{config.about.title}</h2>
                                {config.about.paragraphs.map((p) => (
                                    <p key={p} className={styles.bodyText}>{p}</p>
                                ))}
                            </div>
                        </div>

                        <div className={styles.pillarGrid}>
                            {config.about.pillars.map((pillar) => (
                                <article key={pillar.numeral} className={styles.pillarCard}>
                                    <span className={styles.numeral}>{pillar.numeral}</span>
                                    <h3>{pillar.title}</h3>
                                    <p>{pillar.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="services" className={`${styles.section} ${styles.surfaceWarm}`}>
                    <div className={styles.container}>
                        <div className={styles.sectionHeaderRow}>
                            <div>
                                <p className={styles.eyebrow}>Curated Dentistry</p>
                                <h2 className={styles.sectionTitle}>Signature Treatments</h2>
                            </div>
                            <div className={styles.filterGroup} role="group" aria-label="Filter treatments">
                                {SERVICE_GROUPS.map((group) => (
                                    <button
                                        key={group}
                                        type="button"
                                        className={`${styles.filterPill} ${activeGroup === group ? styles.filterPillActive : ''}`}
                                        onClick={() => setActiveGroup(group)}
                                    >
                                        {group}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <ul className={styles.serviceGrid}>
                            {filteredServices.map((service) => (
                                <li key={service.title} className={styles.serviceCard}>
                                    <span className={styles.serviceTag}>{service.group}</span>
                                    <h3>{service.title}</h3>
                                    <p>{service.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SharedDentalGallery
                    variant="warm"
                    eyebrow="Inside The Atelier"
                    title="Private Suites & Equipment Gallery"
                    items={config.galleryItems}
                />

                <section id="doctors" className={styles.section}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>Clinical Leadership</p>
                        <h2 className={styles.sectionTitle}>Meet Our Specialists</h2>

                        <ul className={styles.doctorGrid}>
                            {config.doctors.map((doc) => (
                                <li key={doc.name} className={styles.doctorCard}>
                                    <div className={styles.docImageBox}>
                                        <img src={doc.photo} alt={doc.name} />
                                    </div>
                                    <h3>{doc.name}</h3>
                                    <p className={styles.docRole}>{doc.role}</p>
                                    <p className={styles.docMeta}>{doc.qualification} · {doc.experience}</p>
                                    <p className={styles.bodyText}>{doc.bio}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.whyBand}>
                    <div className={styles.container}>
                        <p className={styles.eyebrowLight}>The Atelier Standard</p>
                        <h2 className={styles.sectionTitleLight}>Why Discerning Patients Choose Us</h2>
                        <div className={styles.whyGrid}>
                            {config.why.map((item) => (
                                <div key={item.title} className={styles.whyItem}>
                                    <span className={styles.whyIcon}>
                                        <DentalIcon name={item.icon} size={20} />
                                    </span>
                                    <h3>{item.title}</h3>
                                    <p>{item.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="reviews" className={`${styles.section} ${styles.surfaceWarm}`}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>Patient Reflections</p>
                        <h2 className={styles.sectionTitle}>Stories of Renewed Confidence</h2>
                        <div className={styles.quoteGrid}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.quoteCard}>
                                    <p className={styles.quoteText}>&ldquo;{t.text}&rdquo;</p>
                                    <footer>
                                        <strong>{t.name}</strong> · <span>{t.treatment}</span>
                                    </footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="appointment" className={styles.section}>
                    <div className={`${styles.container} ${styles.bookingGrid}`}>
                        <div>
                            <p className={styles.eyebrow}>Private Concierge</p>
                            <h2 className={styles.sectionTitle}>Reserve Your Consultation</h2>
                            <p className={styles.bodyText}>
                                Share your preferred date and treatment interest. Our patient coordinator will
                                confirm a private suite time via phone or WhatsApp.
                            </p>
                            <div id="contact" className={styles.contactCard}>
                                <p><strong>Studio Address:</strong> {config.address}</p>
                                <p><strong>Telephone:</strong> <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a></p>
                                <p><strong>Email:</strong> <a href={`mailto:${config.email}`}>{config.email}</a></p>
                                <div className={styles.hoursList}>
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
                                <div className={styles.successBox} role="status">
                                    <h3>Consultation Prepared for {submitted.name}</h3>
                                    <p>
                                        Frontend validation passed. Click below to dispatch your private request
                                        on WhatsApp.
                                    </p>
                                    <div className={styles.heroActions}>
                                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.goldBtn}>
                                            <DentalIcon name="whatsapp" size={16} />
                                            Send via WhatsApp
                                        </a>
                                        <button type="button" className={styles.ghostBtn} onClick={resetSubmitted}>
                                            New request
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
                                        <label htmlFor="field-service">Treatment of Interest *</label>
                                        <select id="field-service" name="service" value={values.service} onChange={handleChange}>
                                            <option value="">Select treatment</option>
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
                                        <label htmlFor="field-message">Notes (optional)</label>
                                        <textarea id="field-message" name="message" rows="3" value={values.message} onChange={handleChange} />
                                    </div>
                                    <button type="submit" className={styles.goldBtn}>Request Private Consultation</button>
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
                    <p className={styles.footerNote}>
                        © {new Date().getFullYear()} {config.name}. Fictional template demonstration.
                    </p>
                </div>
            </footer>
        </div>
    )
}
