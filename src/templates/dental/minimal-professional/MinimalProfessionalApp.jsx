import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import DentalIcon from '../shared/DentalIcon.jsx'
import SharedDentalGallery from '../shared/SharedDentalGallery.jsx'
import { todayDateString, useAppointmentForm } from '../shared/useAppointmentForm.js'
import config from './config.js'
import styles from './MinimalProfessional.module.css'

export default function MinimalProfessionalApp() {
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
                    templateName="Minimal & Professional"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/dental-minimal"
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label="Minimal clinical navigation">
                    <a href="#top" className={styles.brand}>{config.name}</a>

                    <button
                        type="button"
                        className={styles.menuBtn}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((o) => !o)}
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </button>

                    <ul className={`${styles.navLinks} ${menuOpen ? styles.navLinksOpen : ''}`}>
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>01 Practice</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>02 Services</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>03 Gallery</a></li>
                        <li><a href="#doctors" onClick={() => setMenuOpen(false)}>04 Clinicians</a></li>
                        <li><a href="#reviews" onClick={() => setMenuOpen(false)}>04 Reviews</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>05 Contact</a></li>
                        <li><a href="#appointment" className={styles.navCta} onClick={() => setMenuOpen(false)}>Book Visit</a></li>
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
                                <a href="#appointment" className={styles.primaryBtn}>Schedule Appointment</a>
                                <a href={`tel:${config.phone.tel}`} className={styles.outlineBtn}>{config.phone.display}</a>
                            </div>
                        </div>
                        <div className={styles.heroPhoto}>
                            <img src={config.hero.image} alt={config.hero.imageAlt} />
                        </div>
                    </div>
                </section>

                <section id="about" className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div className={styles.indexCol}>
                            <span className={styles.indexLabel}>01 / PRACTICE</span>
                            <h2 className={styles.sectionTitle}>Clinical Standards</h2>
                        </div>
                        <div>
                            <p className={styles.bodyText}>{config.about.summary}</p>
                            <div className={styles.standardsGrid}>
                                {config.about.standards.map((st) => (
                                    <div key={st.label} className={styles.standardCell}>
                                        <span className={styles.cellLabel}>{st.label}</span>
                                        <strong className={styles.cellValue}>{st.value}</strong>
                                    </div>
                                ))}
                            </div>
                            <div className={styles.suiteFrame}>
                                <img src={config.about.image} alt={config.about.imageAlt} />
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div className={styles.indexCol}>
                            <span className={styles.indexLabel}>02 / TREATMENTS</span>
                            <h2 className={styles.sectionTitle}>Services & Durations</h2>
                        </div>
                        <ul className={styles.tableList}>
                            {config.services.map((s) => (
                                <li key={s.code} className={styles.tableRow}>
                                    <span className={styles.codeTag}>{s.code}</span>
                                    <div>
                                        <h3>{s.title}</h3>
                                        <p>{s.description}</p>
                                    </div>
                                    <span className={styles.durationTag}>{s.duration}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SharedDentalGallery
                    variant="minimal"
                    eyebrow="Clinical Environment"
                    title="Practice & Equipment Gallery"
                    items={config.galleryItems}
                />

                <section id="doctors" className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div className={styles.indexCol}>
                            <span className={styles.indexLabel}>03 / CLINICIANS</span>
                            <h2 className={styles.sectionTitle}>Medical Team</h2>
                        </div>
                        <ul className={styles.doctorGrid}>
                            {config.doctors.map((doc) => (
                                <li key={doc.name} className={styles.doctorCard}>
                                    <img src={doc.photo} alt={doc.name} className={styles.docPhoto} />
                                    <h3>{doc.name}</h3>
                                    <p className={styles.docRole}>{doc.role}</p>
                                    <p className={styles.docMeta}>{doc.qualification} · {doc.experience}</p>
                                    <p className={styles.bodyText}>{doc.bio}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div className={styles.indexCol}>
                            <span className={styles.indexLabel}>04 / APPROACH</span>
                            <h2 className={styles.sectionTitle}>Why Veritas</h2>
                        </div>
                        <div className={styles.whyGrid}>
                            {config.why.map((w) => (
                                <div key={w.title} className={styles.whyCell}>
                                    <h3>{w.title}</h3>
                                    <p>{w.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="reviews" className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div className={styles.indexCol}>
                            <span className={styles.indexLabel}>05 / FEEDBACK</span>
                            <h2 className={styles.sectionTitle}>Patient Notes</h2>
                        </div>
                        <div className={styles.whyGrid}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.whyCell}>
                                    <p>&ldquo;{t.text}&rdquo;</p>
                                    <footer className={styles.docMeta}>{t.name} · {t.treatment}</footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="appointment" className={styles.section}>
                    <div className={`${styles.container} ${styles.splitSection}`}>
                        <div id="contact" className={styles.indexCol}>
                            <span className={styles.indexLabel}>06 / APPOINTMENT</span>
                            <h2 className={styles.sectionTitle}>Book & Contact</h2>
                            <p className={styles.bodyText}>{config.address}</p>
                            <p className={styles.bodyText}>
                                <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a> ·{' '}
                                <a href={`mailto:${config.email}`}>{config.email}</a>
                            </p>
                            <div className={styles.hoursBlock}>
                                {config.hours.map((h) => (
                                    <div key={h.days}>
                                        <span>{h.days}</span>
                                        <span>{h.time}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.formBox}>
                            {submitted ? (
                                <div role="status">
                                    <h3>Enquiry Ready for {submitted.name}</h3>
                                    <p className={styles.bodyText}>
                                        Validated in browser. Send directly on WhatsApp to confirm your time.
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
                                        <label htmlFor="field-phone">Phone *</label>
                                        <input id="field-phone" name="phone" type="tel" value={values.phone} onChange={handleChange} />
                                        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-service">Service *</label>
                                        <select id="field-service" name="service" value={values.service} onChange={handleChange}>
                                            <option value="">Select service</option>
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
                                    <button type="submit" className={styles.primaryBtn}>Request Appointment</button>
                                </form>
                            )}
                        </div>
                    </div>
                </section>
            </main>

            <footer className={styles.footer}>
                <div className={`${styles.container} ${styles.footerInner}`}>
                    <strong>{config.name}</strong>
                    <span>© {new Date().getFullYear()} {config.name}. Fictional demo template.</span>
                </div>
            </footer>
        </div>
    )
}
