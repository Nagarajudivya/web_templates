import { useState } from 'react'
import templates from '../../templates/registry.js'
import {
    ENQUIRY_CATEGORY_OPTIONS,
    ENQUIRY_SERVICE_OPTIONS,
    STUDIO_IDENTITY,
} from '../data/studioPortfolioData.js'
import { submitCustomizationEnquiry } from '../services/enquiryApi.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioContact.module.css'

const INITIAL_VALUES = {
    name: '',
    businessName: '',
    email: '',
    phone: '',
    businessCategory: 'Dental Clinics',
    interestedService: 'Website Template Customization',
    selectedTemplateSlug: '',
    requirements: '',
    additionalMessage: '',
}

function validateEnquiry(values) {
    const found = {}
    if (values.name.trim().length < 2) {
        found.name = 'Please enter your full name.'
    }
    if (values.businessName.trim().length < 2) {
        found.businessName = 'Please enter your clinic, school, or business name.'
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
        found.email = 'Please enter a valid email address.'
    }
    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 15) {
        found.phone = 'Please enter a valid phone number (10 to 15 digits).'
    }
    if (values.requirements.trim().length < 5) {
        found.requirements = 'Please describe your project requirements (at least 5 characters).'
    }
    return found
}

export default function StudioContact({ prefillSelection }) {
    const [values, setValues] = useState(() => ({
        ...INITIAL_VALUES,
        businessCategory: prefillSelection?.businessCategory || INITIAL_VALUES.businessCategory,
        interestedService: prefillSelection?.interestedService || INITIAL_VALUES.interestedService,
        selectedTemplateSlug: prefillSelection?.selectedTemplateSlug || '',
    }))
    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [apiResult, setApiResult] = useState(null)

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((prev) => ({ ...prev, [name]: value }))
        setErrors((prev) => ({ ...prev, [name]: undefined }))
    }

    const buildWhatsappHref = () => {
        const chosenTemplate = templates.find((t) => t.slug === values.selectedTemplateSlug)
        const lines = [
            `Hello ${STUDIO_IDENTITY.name}, I would like to discuss a website project.`,
            values.name.trim() ? `Name: ${values.name.trim()}` : null,
            values.businessName.trim() ? `Business: ${values.businessName.trim()}` : null,
            values.email.trim() ? `Email: ${values.email.trim()}` : null,
            values.phone.trim() ? `Phone: ${values.phone.trim()}` : null,
            `Category: ${values.businessCategory}`,
            `Service: ${values.interestedService}`,
            chosenTemplate ? `Selected Template: ${chosenTemplate.name}` : null,
            values.requirements.trim() ? `Requirements: ${values.requirements.trim()}` : null,
            values.additionalMessage.trim() ? `Notes: ${values.additionalMessage.trim()}` : null,
        ].filter(Boolean)

        return `https://wa.me/${STUDIO_IDENTITY.whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setApiResult(null)

        const found = validateEnquiry(values)
        setErrors(found)

        const firstInvalid = Object.keys(found)[0]
        if (firstInvalid) {
            document.getElementById(`studio-${firstInvalid}`)?.focus()
            return
        }

        setIsSubmitting(true)
        const result = await submitCustomizationEnquiry(values)
        setIsSubmitting(false)

        if (result.ok) {
            setApiResult({
                ok: true,
                message: `${result.message} (Reference #${result.data?.id ?? 'Saved'})`,
            })
            setValues(INITIAL_VALUES)
        } else {
            if (result.fieldErrors) {
                setErrors((prev) => ({
                    ...prev,
                    name: result.fieldErrors.customerName || prev.name,
                    email: result.fieldErrors.email || prev.email,
                    phone: result.fieldErrors.phoneNumber || prev.phone,
                    businessName: result.fieldErrors.businessName || prev.businessName,
                    requirements: result.fieldErrors.requirements || prev.requirements,
                }))
            }
            setApiResult({
                ok: false,
                message: result.error,
            })
        }
    }

    const whatsappHref = buildWhatsappHref()

    return (
        <section id="contact" className={styles.section} aria-labelledby="contact-heading">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.infoCol}>
                        <p className={styles.eyebrow}>Project Enquiry</p>
                        <h2 id="contact-heading" className={styles.title}>
                            Let&apos;s Build Something Remarkable.
                        </h2>
                        <p className={styles.lead}>
                            Share your business category, preferred template or custom idea, and goals. Enquiries submit directly to our Spring Boot customization API when running, or connect instantly via WhatsApp.
                        </p>

                        <div className={styles.contactCards}>
                            <a href={`mailto:${STUDIO_IDENTITY.email}`} className={styles.contactItem}>
                                <span className={styles.contactLabel}>Email Studio</span>
                                <span className={styles.contactValue}>{STUDIO_IDENTITY.email}</span>
                            </a>
                            <a
                                href={whatsappHref}
                                target="_blank"
                                rel="noreferrer"
                                className={styles.contactItem}
                            >
                                <span className={styles.contactLabel}>WhatsApp &amp; Phone</span>
                                <span className={`${styles.contactValue} ${styles.waValue}`}>
                                    {STUDIO_IDENTITY.phoneDisplay}
                                </span>
                            </a>
                            <div className={styles.contactItem}>
                                <span className={styles.contactLabel}>Location Focus</span>
                                <span className={styles.contactValue}>{STUDIO_IDENTITY.region}</span>
                            </div>
                        </div>
                    </div>

                    <div className={styles.formCard}>
                        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="studio-name">Name *</label>
                                    <input
                                        id="studio-name"
                                        name="name"
                                        type="text"
                                        placeholder="e.g. Dr. Ananya Rao"
                                        value={values.name}
                                        onChange={handleChange}
                                    />
                                    {errors.name && <span className={styles.error}>{errors.name}</span>}
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="studio-businessName">Business Name *</label>
                                    <input
                                        id="studio-businessName"
                                        name="businessName"
                                        type="text"
                                        placeholder="e.g. BrightSmile Dental Care"
                                        value={values.businessName}
                                        onChange={handleChange}
                                    />
                                    {errors.businessName && (
                                        <span className={styles.error}>{errors.businessName}</span>
                                    )}
                                </div>
                            </div>

                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="studio-email">Email *</label>
                                    <input
                                        id="studio-email"
                                        name="email"
                                        type="email"
                                        placeholder="name@example.com"
                                        value={values.email}
                                        onChange={handleChange}
                                    />
                                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="studio-phone">Phone Number *</label>
                                    <input
                                        id="studio-phone"
                                        name="phone"
                                        type="tel"
                                        placeholder="+91 98480 00000"
                                        value={values.phone}
                                        onChange={handleChange}
                                    />
                                    {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                                </div>
                            </div>

                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="studio-businessCategory">Business Category *</label>
                                    <select
                                        id="studio-businessCategory"
                                        name="businessCategory"
                                        value={values.businessCategory}
                                        onChange={handleChange}
                                    >
                                        {ENQUIRY_CATEGORY_OPTIONS.map((cat) => (
                                            <option key={cat} value={cat}>
                                                {cat}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="studio-interestedService">Interested Service *</label>
                                    <select
                                        id="studio-interestedService"
                                        name="interestedService"
                                        value={values.interestedService}
                                        onChange={handleChange}
                                    >
                                        {ENQUIRY_SERVICE_OPTIONS.map((srv) => (
                                            <option key={srv} value={srv}>
                                                {srv}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="studio-selectedTemplateSlug">
                                    Selected Template (optional)
                                </label>
                                <select
                                    id="studio-selectedTemplateSlug"
                                    name="selectedTemplateSlug"
                                    value={values.selectedTemplateSlug}
                                    onChange={handleChange}
                                >
                                    <option value="">Not decided yet / Custom website</option>
                                    {templates.map((item) => (
                                        <option key={item.id} value={item.slug}>
                                            {item.category} — {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="studio-requirements">Project Requirements *</label>
                                <textarea
                                    id="studio-requirements"
                                    name="requirements"
                                    rows="3"
                                    placeholder="Share your services, city/locality, branding colours, or appointment booking needs..."
                                    value={values.requirements}
                                    onChange={handleChange}
                                />
                                {errors.requirements && (
                                    <span className={styles.error}>{errors.requirements}</span>
                                )}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="studio-additionalMessage">
                                    Additional Message (optional)
                                </label>
                                <textarea
                                    id="studio-additionalMessage"
                                    name="additionalMessage"
                                    rows="2"
                                    placeholder="Preferred launch timeline or questions..."
                                    value={values.additionalMessage}
                                    onChange={handleChange}
                                />
                            </div>

                            {apiResult && (
                                <p
                                    role="status"
                                    className={apiResult.ok ? styles.statusSuccess : styles.statusError}
                                >
                                    {apiResult.message}
                                </p>
                            )}

                            <div className={styles.actions}>
                                <button
                                    type="submit"
                                    className={styles.submitBtn}
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Sending Enquiry...' : 'Submit Enquiry'}
                                </button>

                                <a
                                    href={whatsappHref}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={styles.whatsappBtn}
                                >
                                    <GalleryIcon name="whatsapp" size={17} />
                                    WhatsApp Us
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    )
}
