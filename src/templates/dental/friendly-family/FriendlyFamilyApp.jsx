import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import DentalIcon from '../shared/DentalIcon.jsx'
import SharedDentalGallery from '../shared/SharedDentalGallery.jsx'
import { todayDateString, useAppointmentForm } from '../shared/useAppointmentForm.js'
import config from './config.js'
import styles from './FriendlyFamily.module.css'

export default function FriendlyFamilyApp() {
    const [searchParams] = useSearchParams()
    const isEmbedded = searchParams.get('embed') === '1'
    const [activeAgeId, setActiveAgeId] = useState(config.ageGroups[0].id)
    const [menuOpen, setMenuOpen] = useState(false)

    const activeAge = config.ageGroups.find((g) => g.id === activeAgeId) || config.ageGroups[0]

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
                    templateName="Friendly & Family"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/dental-family"
                />
            )}

            <header className={styles.header}>
                <nav className={styles.nav} aria-label="Family clinic navigation">
                    <a href="#top" className={styles.brand}>
                        <span className={styles.brandPill}>
                            <DentalIcon name="smile" size={20} />
                        </span>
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

                    <ul className={`${styles.navList} ${menuOpen ? styles.navListOpen : ''}`}>
                        <li><a href="#ages" onClick={() => setMenuOpen(false)}>Care by Age</a></li>
                        <li><a href="#about" onClick={() => setMenuOpen(false)}>Our Clinic</a></li>
                        <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
                        <li><a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a></li>
                        <li><a href="#doctors" onClick={() => setMenuOpen(false)}>Doctors</a></li>
                        <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                        <li><a href="#appointment" className={styles.navCta} onClick={() => setMenuOpen(false)}>Book Family Visit</a></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section className={styles.hero}>
                    <div className={`${styles.container} ${styles.heroGrid}`}>
                        <div>
                            <span className={styles.pillBadge}>{config.hero.badge}</span>
                            <h1 className={styles.heroTitle}>{config.hero.title}</h1>
                            <p className={styles.heroLead}>{config.hero.subtitle}</p>
                            <div className={styles.actions}>
                                <a href="#appointment" className={styles.coralBtn}>Book a Family Visit</a>
                                <a href={`tel:${config.phone.tel}`} className={styles.sageBtn}>
                                    <DentalIcon name="phone" size={16} />
                                    {config.phone.display}
                                </a>
                            </div>
                            <ul className={styles.perksRow}>
                                {config.hero.perks.map((perk) => (
                                    <li key={perk}>
                                        <DentalIcon name="check" size={15} />
                                        {perk}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className={styles.heroPhotoWrap}>
                            <img src={config.hero.image} alt={config.hero.imageAlt} className={styles.heroPhoto} />
                        </div>
                    </div>
                </section>

                <section id="ages" className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Tailored Care For Every Smile</p>
                            <h2 className={styles.sectionTitle}>Who Are You Booking For?</h2>
                        </div>

                        <div className={styles.ageTabs} role="tablist" aria-label="Choose family age group">
                            {config.ageGroups.map((group) => (
                                <button
                                    key={group.id}
                                    type="button"
                                    role="tab"
                                    aria-selected={activeAgeId === group.id}
                                    className={`${styles.ageTab} ${activeAgeId === group.id ? styles.ageTabActive : ''}`}
                                    onClick={() => setActiveAgeId(group.id)}
                                >
                                    {group.label}
                                </button>
                            ))}
                        </div>

                        <div className={styles.agePanel}>
                            <div>
                                <h3>{activeAge.headline}</h3>
                                <p>{activeAge.description}</p>
                            </div>
                            <ul className={styles.ageChecklist}>
                                {activeAge.tips.map((tip) => (
                                    <li key={tip}>
                                        <span className={styles.checkDot}><DentalIcon name="check" size={14} /></span>
                                        {tip}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </section>

                <section id="about" className={`${styles.section} ${styles.sageSurface}`}>
                    <div className={`${styles.container} ${styles.aboutGrid}`}>
                        <div className={styles.roundedMedia}>
                            <img src={config.about.image} alt={config.about.imageAlt} />
                        </div>
                        <div>
                            <p className={styles.eyebrow}>About Our Clinic</p>
                            <h2 className={styles.sectionTitle}>{config.about.title}</h2>
                            <p className={styles.bodyText}>{config.about.text}</p>
                            <div className={styles.whyMiniGrid}>
                                {config.why.map((w) => (
                                    <div key={w.title} className={styles.whyMiniCard}>
                                        <span className={styles.miniIcon}><DentalIcon name={w.icon} size={18} /></span>
                                        <strong>{w.title}</strong>
                                        <p>{w.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>

                <section id="services" className={styles.section}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Gentle Treatments</p>
                            <h2 className={styles.sectionTitle}>All Your Family’s Dental Care Under One Roof</h2>
                        </div>
                        <ul className={styles.cardGrid}>
                            {config.services.map((s) => (
                                <li key={s.title} className={styles.softCard}>
                                    <span className={styles.cardIcon}><DentalIcon name={s.icon} size={22} /></span>
                                    <h3>{s.title}</h3>
                                    <p>{s.description}</p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <SharedDentalGallery
                    variant="coral"
                    eyebrow="Clinic Photo Tour"
                    title="Inside SunnyCare Family Dental"
                    items={config.galleryItems}
                />

                <section id="doctors" className={`${styles.section} ${styles.creamSurface}`}>
                    <div className={styles.container}>
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Friendly Faces</p>
                            <h2 className={styles.sectionTitle}>Meet Our Family Dentists</h2>
                        </div>
                        <ul className={styles.cardGrid}>
                            {config.doctors.map((doc) => (
                                <li key={doc.name} className={styles.doctorCard}>
                                    <img src={doc.photo} alt={doc.name} className={styles.doctorImg} />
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
                        <div className={styles.centerHeading}>
                            <p className={styles.eyebrow}>Loved By Neighbourhood Families</p>
                            <h2 className={styles.sectionTitle}>Kind Words From Parents & Patients</h2>
                        </div>
                        <div className={styles.cardGrid}>
                            {config.testimonials.map((t) => (
                                <blockquote key={t.name} className={styles.reviewCard}>
                                    <div className={styles.stars} aria-label="5 out of 5 stars">
                                        {Array.from({ length: 5 }, (_, i) => (
                                            <DentalIcon key={i} name="star" size={16} filled />
                                        ))}
                                    </div>
                                    <p>&ldquo;{t.text}&rdquo;</p>
                                    <footer><strong>{t.name}</strong> · {t.treatment}</footer>
                                </blockquote>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="appointment" className={`${styles.section} ${styles.sageSurface}`}>
                    <div className={`${styles.container} ${styles.bookingGrid}`}>
                        <div id="contact">
                            <p className={styles.eyebrow}>Visit Us Soon</p>
                            <h2 className={styles.sectionTitle}>Book Your Family’s Appointment</h2>
                            <p className={styles.bodyText}>
                                Need back-to-back slots for parents and kids? Let us know in the message box
                                and we will line them up cleanly.
                            </p>
                            <div className={styles.contactBox}>
                                <p><strong>Address:</strong> {config.address}</p>
                                <p><strong>Phone:</strong> <a href={`tel:${config.phone.tel}`}>{config.phone.display}</a></p>
                                <p><strong>Email:</strong> <a href={`mailto:${config.email}`}>{config.email}</a></p>
                                {config.hours.map((h) => (
                                    <p key={h.days}><strong>{h.days}:</strong> {h.time}</p>
                                ))}
                            </div>
                        </div>

                        <div className={styles.formCard}>
                            {submitted ? (
                                <div role="status">
                                    <h3>Thank you, {submitted.name}!</h3>
                                    <p className={styles.bodyText}>
                                        Your family enquiry is ready. Send it via WhatsApp for quick confirmation.
                                    </p>
                                    <div className={styles.actions}>
                                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className={styles.coralBtn}>
                                            <DentalIcon name="whatsapp" size={16} />
                                            Send on WhatsApp
                                        </a>
                                        <button type="button" className={styles.sageBtn} onClick={resetSubmitted}>
                                            Book another
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} noValidate>
                                    <div className={styles.field}>
                                        <label htmlFor="field-name">Parent / Patient Name *</label>
                                        <input id="field-name" name="name" type="text" value={values.name} onChange={handleChange} />
                                        {errors.name && <span className={styles.error}>{errors.name}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-phone">Phone / WhatsApp *</label>
                                        <input id="field-phone" name="phone" type="tel" value={values.phone} onChange={handleChange} />
                                        {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                                    </div>
                                    <div className={styles.field}>
                                        <label htmlFor="field-service">Service *</label>
                                        <select id="field-service" name="service" value={values.service} onChange={handleChange}>
                                            <option value="">Choose service</option>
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
                                        <label htmlFor="field-message">Family Notes (e.g., child age, number of slots)</label>
                                        <textarea id="field-message" name="message" rows="3" value={values.message} onChange={handleChange} />
                                    </div>
                                    <button type="submit" className={styles.coralBtn}>Send Family Enquiry</button>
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
                        © {new Date().getFullYear()} {config.name}. Fictional demo template.
                    </p>
                </div>
            </footer>
        </div>
    )
}
