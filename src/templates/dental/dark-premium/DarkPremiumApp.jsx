import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import DentalIcon from '../shared/DentalIcon.jsx'
import SharedDentalGallery from '../shared/SharedDentalGallery.jsx'
import { todayDateString, useAppointmentForm } from '../shared/useAppointmentForm.js'
import config from './config.js'
import styles from './DarkPremium.module.css'

export default function DarkPremiumApp() {
    const [searchParams] = useSearchParams()
    const isEmbedded = searchParams.get('embed') === '1'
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

    return (
        <div className={styles.root} id="top">
            {!isEmbedded && (
                <DemoTopBar
                    templateName="Dark Premium"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/dental-dark"
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label="Dark luxury navigation">
                    <a href="#top" className={styles.brand}>
                        <span className={styles.brandDot} />
                        {config.name}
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
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>Lounge</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>Treatments</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
                        <li><a href="#doctors" onClick={() => setMenuOpen(false)}>Clinicians</a></li>
                        <li><a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                        <li><a href="#appointment" className={styles.navCta} onClick={() => setMenuOpen(false)}>Reserve Suite</a></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section className={styles.hero}>
                    <div className={`${styles.container} ${styles.heroGrid}`}>
                        <div>
                            <p className={styles.eyebrow}>{config.hero.eyebrow}</p>
                            <h1 className={styles.heroTitle}>{config.hero.title}</h1>
                            <p className={styles.heroLead}>{config.hero.subtitle}</p>
                            <div className={styles.actions}>
                                <a href="#appointment" className={styles.goldBtn}>Reserve Private Visit</a>
                                <a href={`tel:${config.phone.tel}`} className={styles.outlineBtn}>
                                    <DentalIcon name="phone" size={16} />
                                    {config.phone.display}
                                </a>
                            </div>
                        </div>

                        <div className={styles.heroMedia}>
                            <img src={config.hero.image} alt={config.hero.imageAlt} />
                        </div>
                    </div>

                    <div className={`${styles.container} ${styles.metricsStrip}`}>
                        {config.hero.metrics.map((m) => (
                            <div key={m.label} className={styles.metricCard}>
                                <span className={styles.metricValue}>{m.value}</span>
                                <span className={styles.metricLabel}>{m.label}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section id="about" className={styles.section}>
                    <div className={`${styles.container} ${styles.aboutGrid}`}>
                        <div className={styles.aboutFrame}>
                            <img src={config.about.image} alt={config.about.imageAlt} />
                        </div>
                        <div>
                            <p className={styles.eyebrow}>About The Lounge</p>
                            <h2 className={styles.sectionTitle}>{config.about.title}</h2>
                            {config.about.paragraphs.map((p) => (
                                <p key={p} className={styles.bodyText}>{p}</p>
                            ))}
                            <div className={styles.whyList}>
                                {config.why.map((w) => (
                                    <div key={w.title} className={styles.whyRow}>
                                        <span className={styles.goldIcon}><DentalIcon name={w.icon} size={18} /></span>
                                        <div>
                                            <strong>{w.title}</strong>
                                            <p>{w.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" className={`${styles.section} ${styles.surfaceDark}`}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>Signature Menu</p>
                        <h2 className={styles.sectionTitle}>Bespoke Dental Treatments</h2>
                        <ul className={styles.serviceGrid}>
                            {config.services.map((s) => (
                                <li key={s.title} className={styles.glassCard}>
                                    <span className={styles.code}>{s.code}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SharedDentalGallery
                    variant="dark"
                    eyebrow="Private Lounge"
                    title="Inside Obsidian Smile Lounge"
                    items={config.galleryItems}
                />

                <section id="doctors" className={styles.section}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>Specialists</p>
                        <h2 className={styles.sectionTitle}>Clinical Team</h2>
                        <ul className={styles.doctorGrid}>
                            {config.doctors.map((doc) => (
                                <li key={doc.name} className={styles.doctorCard}>
                                    <img src={doc.photo} alt={doc.name} className={styles.docPhoto} />
                                    <div>
                                        <h3>{doc.name}</h3>
                                        <p className={styles.docRole}>{doc.role}</p>
                                        <p className={styles.docMeta}>{doc.qualification} · {doc.experience}</p>
                                        <p className={styles.bodyText}>{doc.bio}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="reviews" className={`${styles.section} ${styles.surfaceDark}`}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>Testimonials</p>
                        <h2 className={styles.sectionTitle}>Patient Notes</h2>
                        <div className={styles.reviewGrid}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.glassCard}>
                                    <p className={styles.quote}>&ldquo;{t.text}&rdquo;</p>
                                    <footer className={styles.quoteAuthor}>
                                        <strong>{t.name}</strong> · {t.treatment}
                                    </footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="appointment" className={styles.section}>
                    <div className={`${styles.container} ${styles.bookingGrid}`}>
                        <div id="contact">
                            <p className={styles.eyebrow}>Concierge Desk</p>
                            <h2 className={styles.sectionTitle}>Book Your Evening or Weekend Suite</h2>
                            <p className={styles.bodyText}>
                                Submit your details below to prepare a direct WhatsApp message for our lounge desk.
                            </p>
                            <div className={styles.contactCard}>
                                <p><strong>Location:</strong> {config.address}</p>
                                <p><strong>Phone:</strong> <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a></p>
                                <p><strong>Email:</strong> <a href={`mailto:${config.email}`}>{config.email}</a></p>
                                <div className={styles.hours}>
                                    {config.hours.map((h) => (
                                        <div key={h.days}>
                                            <span>{h.days}</span>
                                            <span>{h.time}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={styles.glassCard}>
                            {submitted ? (
                                <div role="status">
                                    <h3>Suite Request Ready for {submitted.name}</h3>
                                    <p className={styles.bodyText}>
                                        Send your validated request via WhatsApp for immediate scheduling.
                                    </p>
                                    <div className={styles.actions}>
                                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.goldBtn}>
                                            <DentalIcon name="whatsapp" size={16} />
                                            Send on WhatsApp
                                        </a>
                                        <button type="button" className={styles.outlineBtn} onClick={resetSubmitted}>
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
                                        <label htmlFor="field-service">Treatment *</label>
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
                                        <label htmlFor="field-message">Preferences (optional)</label>
                                        <textarea id="field-message" name="message" rows="3" value={values.message} onChange={handleChange} />
                                    </div>
                                    <button type="submit" className={styles.goldBtn}>Prepare Suite Enquiry</button>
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
                    <p>© {new Date().getFullYear()} {config.name}. Fictional demo template.</p>
                </div>
            </footer>
        </div>
    )
}
