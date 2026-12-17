import { useState } from 'react'
import Icon from './Icon.jsx'
import styles from '../styles/sections.module.css'

const emptyForm = { name: '', phone: '', service: '', date: '', message: '' }

// Today as YYYY-MM-DD in the visitor's local time (used to block past dates)
const todayString = () => new Date().toLocaleDateString('en-CA')

function validate(values) {
    const errors = {}
    if (values.name.trim().length < 2) {
        errors.name = 'Please enter your full name.'
    }
    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
        errors.phone = 'Please enter a valid phone number.'
    }
    if (!values.service) {
        errors.service = 'Please choose a service.'
    }
    if (values.date && values.date < todayString()) {
        errors.date = 'Please choose today or a future date.'
    }
    return errors
}

export default function Appointment({ section, clinic }) {
    const [values, setValues] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(null) // holds the sent details

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((current) => ({ ...current, [name]: value }))
        // Clear the error for the field being edited
        setErrors((current) => ({ ...current, [name]: undefined }))
    }

    const handleSubmit = (event) => {
        event.preventDefault() // stop the browser reloading the page
        const foundErrors = validate(values)
        setErrors(foundErrors)

        const firstInvalid = Object.keys(foundErrors)[0]
        if (firstInvalid) {
            document.getElementById(`field-${firstInvalid}`)?.focus()
            return
        }

        // DEMO: nothing is sent to a server here. In production, replace this
        // with a form service (Formspree, Web3Forms) or your Spring Boot API.
        setSubmitted(values)
        setValues(emptyForm)
    }

    const whatsappLink = submitted
        ? `https://wa.me/${clinic.whatsapp}?text=${encodeURIComponent(
            [
                `Hello ${clinic.name}, I would like to book an appointment.`,
                `Name: ${submitted.name}`,
                `Phone: ${submitted.phone}`,
                `Service: ${submitted.service}`,
                submitted.date ? `Preferred date: ${submitted.date}` : null,
                submitted.message ? `Message: ${submitted.message}` : null,
            ]
                .filter(Boolean)
                .join('\n'),
        )}`
        : ''

    // Small helper so every field wires up its error message the same way
    const fieldProps = (name) => ({
        id: `field-${name}`,
        name,
        value: values[name],
        onChange: handleChange,
        'aria-invalid': errors[name] ? 'true' : 'false',
        'aria-describedby': errors[name] ? `error-${name}` : undefined,
        className: `${styles.input} ${errors[name] ? styles.inputError : ''}`,
    })

    const errorText = (name) =>
        errors[name] ? (
            <p id={`error-${name}`} className={styles.error} role="alert">
                {errors[name]}
            </p>
        ) : null

    return (
        <section id={section.id} className={styles.appointmentBanner} aria-labelledby={`${section.id}-title`}>
            {clinic.appointment?.image && (
                <img
                    src={clinic.appointment.image}
                    alt={clinic.appointment.imageAlt || clinic.name}
                    className={styles.appointmentBgImg}
                    loading="lazy"
                />
            )}
            <div className={styles.appointmentOverlay} aria-hidden="true" />

            <div className={`${styles.container} ${styles.appointmentInner}`}>
                <div className={styles.headingLight}>
                    <h2 id={`${section.id}-title`} className={styles.titleLight}>
                        {section.title}
                    </h2>
                    {section.subtitle && <p className={styles.subtitleLight}>{section.subtitle}</p>}
                </div>

                <div className={styles.appointmentGrid}>
                    <div className={styles.appointmentInfoLight}>
                        <p className={styles.bodyTextLight}>{clinic.appointment.intro}</p>
                        <ul className={styles.infoListLight}>
                            <li>
                                <Icon name="phone" size={20} />
                                <a href={`tel:${clinic.phone.tel}`}>{clinic.phone.display}</a>
                            </li>
                            <li>
                                <Icon name="whatsapp" size={20} />
                                <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer">
                                    Chat on WhatsApp
                                </a>
                            </li>
                            {clinic.hours?.[0] && (
                                <li>
                                    <Icon name="clock" size={20} />
                                    <span>
                                        {clinic.hours[0].days}: {clinic.hours[0].time}
                                    </span>
                                </li>
                            )}
                        </ul>
                    </div>

                    {submitted ? (
                        <div className={styles.success} role="status">
                            <h3 className={styles.cardTitle}>Thank you, {submitted.name}!</h3>
                            <p className={styles.cardText}>
                                Your enquiry is ready. Send it on WhatsApp for the fastest reply, or call us on{' '}
                                {clinic.phone.display}.
                            </p>
                            <div className={styles.heroActions}>
                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.btn} ${styles.btnPrimary}`}
                                >
                                    <Icon name="whatsapp" size={18} />
                                    Send on WhatsApp
                                </a>
                                <button
                                    type="button"
                                    className={`${styles.btn} ${styles.btnOutline}`}
                                    onClick={() => setSubmitted(null)}
                                >
                                    New enquiry
                                </button>
                            </div>
                        </div>
                    ) : (
                        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                            <div className={styles.field}>
                                <label htmlFor="field-name" className={styles.label}>Full name *</label>
                                <input type="text" autoComplete="name" {...fieldProps('name')} />
                                {errorText('name')}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="field-phone" className={styles.label}>Phone number *</label>
                                <input type="tel" autoComplete="tel" inputMode="tel" {...fieldProps('phone')} />
                                {errorText('phone')}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="field-service" className={styles.label}>Service *</label>
                                <select {...fieldProps('service')}>
                                    <option value="">Select a service</option>
                                    {clinic.services.map((service) => (
                                        <option key={service.title} value={service.title}>
                                            {service.title}
                                        </option>
                                    ))}
                                </select>
                                {errorText('service')}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="field-date" className={styles.label}>Preferred date</label>
                                <input type="date" min={todayString()} {...fieldProps('date')} />
                                {errorText('date')}
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="field-message" className={styles.label}>Message (optional)</label>
                                <textarea rows="4" {...fieldProps('message')} />
                            </div>

                            <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                                Request appointment
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </section>
    )
}