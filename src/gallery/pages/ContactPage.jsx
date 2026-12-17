import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../../shared/context/AuthContext.jsx'
import { CATEGORIES } from '../data/categories.js'
import studioConfig from '../data/studioConfig.js'
import GalleryNavbar from '../components/GalleryNavbar.jsx'
import GalleryIcon from '../components/GalleryIcon.jsx'
import styles from './ContactPage.module.css'

const BUSINESS_OPTIONS = [...CATEGORIES.map((c) => c.singular), 'Other Business']

export default function ContactPage() {
    const [searchParams] = useSearchParams()
    const { user } = useAuth()
    const initialCategory = searchParams.get('category') || 'Dental Clinic'
    const matchedOption =
        BUSINESS_OPTIONS.find((opt) => initialCategory.toLowerCase().includes(opt.toLowerCase())) ||
        'Dental Clinic'

    const [selectedType, setSelectedType] = useState(matchedOption)
    const [name, setName] = useState(user?.name || '')
    const [email, setEmail] = useState(user?.email || '')
    const [message, setMessage] = useState('')
    const [error, setError] = useState('')
    const [preparedUrl, setPreparedUrl] = useState('')

    const buildWhatsappUrl = () => {
        const lines = [
            `Hi ${studioConfig.developerName.split(' ')[0]}, I'd like a custom ${selectedType} website.`,
            name.trim() ? `Name: ${name.trim()}` : null,
            email.trim() ? `Contact: ${email.trim()}` : null,
            message.trim() ? `Requirements: ${message.trim()}` : null,
        ].filter(Boolean)

        return `https://wa.me/${studioConfig.whatsapp}?text=${encodeURIComponent(lines.join('\n'))}`
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        if (message.trim().length < 5) {
            setError('Please write a short note about what you need (at least 5 characters).')
            return
        }

        setError('')
        const url = buildWhatsappUrl()
        setPreparedUrl(url)
        window.open(url, '_blank', 'noopener,noreferrer')
    }

    return (
        <div className={styles.page}>
            <GalleryNavbar />

            <main className={styles.main}>
                <div className={styles.container}>
                    <div className={styles.intro}>
                        <p className={styles.eyebrow}>Start a conversation</p>
                        <h1 className={styles.title}>Let&apos;s build your website.</h1>
                        <p className={styles.subtitle}>
                            Choose your business type and share a quick note. Message{' '}
                            <strong>{studioConfig.developerName}</strong> directly on WhatsApp at{' '}
                            {studioConfig.phone.display}.
                        </p>
                    </div>

                    <section className={styles.card} aria-label="Custom website enquiry form">
                        <div className={styles.typeBlock}>
                            <span className={styles.fieldLabel}>Business type</span>
                            <div className={styles.chips} role="group" aria-label="Select business type">
                                {BUSINESS_OPTIONS.map((option) => (
                                    <button
                                        key={option}
                                        type="button"
                                        className={`${styles.chip} ${selectedType === option ? styles.chipActive : ''}`}
                                        aria-pressed={selectedType === option}
                                        onClick={() => setSelectedType(option)}
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <form className={styles.form} onSubmit={handleSubmit} noValidate>
                            <div className={styles.row2}>
                                <div className={styles.field}>
                                    <label htmlFor="contact-name">Your name (optional)</label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        placeholder="e.g. Priya Sharma"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                    />
                                </div>

                                <div className={styles.field}>
                                    <label htmlFor="contact-email">Email or phone (optional)</label>
                                    <input
                                        id="contact-email"
                                        type="text"
                                        placeholder="name@example.com or phone"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label htmlFor="contact-message">Tell Divya about your website *</label>
                                <textarea
                                    id="contact-message"
                                    rows="4"
                                    placeholder={`I would like a ${selectedType.toLowerCase()} website for my business in Hyderabad with custom photos, services, and booking...`}
                                    value={message}
                                    onChange={(e) => {
                                        setMessage(e.target.value)
                                        if (error) setError('')
                                    }}
                                    required
                                />
                                {error && (
                                    <p className={styles.error} role="alert">
                                        {error}
                                    </p>
                                )}
                            </div>

                            <button type="submit" className={styles.whatsappBtn}>
                                <GalleryIcon name="whatsapp" size={18} />
                                Continue in WhatsApp
                                <GalleryIcon name="arrowUpRight" size={16} />
                            </button>

                            <p className={styles.hint}>
                                Opens WhatsApp with your drafted message to {studioConfig.phone.display}. You review before sending.
                            </p>

                            {preparedUrl && (
                                <p className={styles.readyNotice} role="status">
                                    WhatsApp draft ready —{' '}
                                    <a href={preparedUrl} target="_blank" rel="noreferrer">
                                        click here if a new tab didn&apos;t open
                                    </a>
                                    .
                                </p>
                            )}
                        </form>
                    </section>

                    <div className={styles.directRow}>
                        <a href={`mailto:${studioConfig.email}`} className={styles.directPill}>
                            <GalleryIcon name="mail" size={15} />
                            {studioConfig.email}
                        </a>
                        <a href={`tel:${studioConfig.phone.tel}`} className={styles.directPill}>
                            <GalleryIcon name="phone" size={15} />
                            Call {studioConfig.phone.display}
                        </a>
                        <Link to="/" className={styles.directPill}>
                            <GalleryIcon name="arrowLeft" size={15} />
                            Explore templates
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    )
}
