import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import DentalIcon from '../shared/DentalIcon.jsx'
import SharedDentalGallery from '../shared/SharedDentalGallery.jsx'
import { todayDateString, useAppointmentForm } from '../shared/useAppointmentForm.js'
import config from './config.js'
import styles from './TechFuturistic.module.css'

export default function TechFuturisticApp() {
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
                    templateName="Tech & Futuristic"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/dental-futuristic"
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label="Digital clinic navigation">
                    <a href="#top" className={styles.brand}>
                        <span className={styles.logoChip}>3D</span>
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
                        <li><a href="#workflow" onClick={() => setMenuOpen(false)}>3D Workflow</a></li>
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>Tech Suite</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>Treatments</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>3D Gallery</a></li>
                        <li><a href="#doctors" onClick={() => setMenuOpen(false)}>Team</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                        <li><a href="#appointment" className={styles.navCta} onClick={() => setMenuOpen(false)}>Book 3D Scan</a></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section className={styles.hero}>
                    <div className={`${styles.container} ${styles.heroGrid}`}>
                        <div>
                            <span className={styles.techBadge}>{config.hero.badge}</span>
                            <h1 className={styles.heroTitle}>{config.hero.title}</h1>
                            <p className={styles.heroLead}>{config.hero.subtitle}</p>
                            <div className={styles.actions}>
                                <a href="#appointment" className={styles.cyanBtn}>Schedule 3D Scan</a>
                                <a href={`tel:${config.phone.tel}`} className={styles.outlineBtn}>
                                    <DentalIcon name="phone" size={16} />
                                    {config.phone.display}
                                </a>
                            </div>

                            <div className={styles.specGrid}>
                                {config.hero.specs.map((spec) => (
                                    <div key={spec.label} className={styles.specCard}>
                                        <span className={styles.specValue}>{spec.value}</span>
                                        <span className={styles.specLabel}>{spec.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className={styles.heroFrame}>
                            <img src={config.hero.image} alt={config.hero.imageAlt} />
                        </div>
                    </div>
                </section>

                <section id="workflow" className={styles.section}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>DIGITAL PIPELINE</p>
                        <h2 className={styles.sectionTitle}>3-Step Scan-Guided Care</h2>
                        <div className={styles.grid3}>
                            {config.workflow.map((w) => (
                                <article key={w.step} className={styles.glowCard}>
                                    <span className={styles.stepPill}>STEP {w.step}</span>
                                    <h3>{w.title}</h3>
                                    <p>{w.text}</p>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="about" className={`${styles.section} ${styles.panelSurface}`}>
                    <div className={`${styles.container} ${styles.aboutGrid}`}>
                        <div className={styles.suiteFrame}>
                            <img src={config.about.image} alt={config.about.imageAlt} />
                        </div>
                        <div>
                            <p className={styles.eyebrow}>DIGITAL CLINIC</p>
                            <h2 className={styles.sectionTitle}>{config.about.title}</h2>
                            <p className={styles.bodyText}>{config.about.text}</p>
                            <div className={styles.whyList}>
                                {config.why.map((item) => (
                                    <div key={item.title} className={styles.whyItem}>
                                        <span className={styles.iconNeon}><DentalIcon name={item.icon} size={18} /></span>
                                        <div>
                                            <strong>{item.title}</strong>
                                            <p>{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" className={styles.section}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>CAPABILITIES</p>
                        <h2 className={styles.sectionTitle}>Digital Dental Services</h2>
                        <ul className={styles.grid3}>
                            {config.services.map((s) => (
                                <li key={s.title} className={styles.glowCard}>
                                    <div className={styles.cardTop}>
                                        <span className={styles.iconNeon}><DentalIcon name={s.icon} size={20} /></span>
                                        <span className={styles.tag}>{s.tag}</span>
                                    </div>
                                    <h3>{s.title}</h3>
                                    <p>{s.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SharedDentalGallery
                    variant="tech"
                    eyebrow="DIGITAL LAB & SUITES"
                    title="Inside NovaDent 3D Clinic"
                    items={config.galleryItems}
                />

                <section id="doctors" className={`${styles.section} ${styles.panelSurface}`}>
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>CLINICAL SPECIALISTS</p>
                        <h2 className={styles.sectionTitle}>Digital Care Team</h2>
                        <ul className={styles.grid3}>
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
                    <div className={styles.container}>
                        <p className={styles.eyebrow}>PATIENT FEEDBACK</p>
                        <h2 className={styles.sectionTitle}>Verified Visit Experiences</h2>
                        <div className={styles.grid3}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.glowCard}>
                                    <p>&ldquo;{t.text}&rdquo;</p>
                                    <footer className={styles.quoteMeta}>
                                        <strong>{t.name}</strong> · {t.treatment}
                                    </footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="appointment" className={`${styles.section} ${styles.panelSurface}`}>
                    <div className={`${styles.container} ${styles.bookingGrid}`}>
                        <div id="contact">
                            <p className={styles.eyebrow}>BOOKING TERMINAL</p>
                            <h2 className={styles.sectionTitle}>Book Your 3D Consultation</h2>
                            <p className={styles.bodyText}>
                                Validate your appointment details below and connect instantly via WhatsApp.
                            </p>
                            <div className={styles.glowCard}>
                                <p><strong>Clinic:</strong> {config.address}</p>
                                <p><strong>Phone:</strong> <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a></p>
                                <p><strong>Email:</strong> <a href={`mailto:${config.email}`}>{config.email}</a></p>
                                {config.hours.map((h) => (
                                    <p key={h.days}><strong>{h.days}:</strong> {h.time}</p>
                                ))}
                            </div>
                        </div>

                        <div className={styles.glowCard}>
                            {submitted ? (
                                <div role="status">
                                    <h3>Scan Request Prepared for {submitted.name}</h3>
                                    <p className={styles.bodyText}>Send via WhatsApp to confirm your slot.</p>
                                    <div className={styles.actions}>
                                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.cyanBtn}>
                                            <DentalIcon name="whatsapp" size={16} />
                                            Send on WhatsApp
                                        </a>
                                        <button type="button" className={styles.outlineBtn} onClick={resetSubmitted}>
                                            Reset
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
                                    <button type="submit" className={styles.cyanBtn}>Prepare 3D Scan Enquiry</button>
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
