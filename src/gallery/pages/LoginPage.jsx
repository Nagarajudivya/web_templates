import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../shared/context/AuthContext.jsx'
import GalleryIcon from '../components/GalleryIcon.jsx'
import styles from './LoginPage.module.css'

export default function LoginPage() {
    const { login, register } = useAuth()
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [mode, setMode] = useState('signin')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    const switchMode = (nextMode) => {
        setMode(nextMode)
        setError('')
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        setError('')
        setIsSubmitting(true)

        try {
            if (mode === 'signup') {
                await register({ name, email, password })
            } else {
                await login({ email, password })
            }

            setName('')
            setEmail('')
            setPassword('')
            if (pathname !== '/') {
                navigate('/', { replace: true })
            }
        } catch (err) {
            setError(err?.message || 'Unable to sign in. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className={styles.page}>
            <div className={styles.card}>
                <div className={styles.brandHeader}>
                    <span className={styles.logoMark} aria-hidden="true">
                        <GalleryIcon name="sparkle" size={18} />
                    </span>
                    <span className={styles.brandEyebrow}>Design · Code · Create</span>
                </div>

                <h1 className={styles.title}>
                    {mode === 'signin' ? 'Welcome back' : 'Create your account'}
                </h1>
                <p className={styles.subtitle}>
                    {mode === 'signin'
                        ? 'Sign in with your account to explore the website showcase.'
                        : 'Create an account to access all business website templates.'}
                </p>

                <div className={styles.tabs} role="tablist" aria-label="Authentication mode">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signin'}
                        className={`${styles.tab} ${mode === 'signin' ? styles.tabActive : ''}`}
                        onClick={() => switchMode('signin')}
                    >
                        Sign in
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={mode === 'signup'}
                        className={`${styles.tab} ${mode === 'signup' ? styles.tabActive : ''}`}
                        onClick={() => switchMode('signup')}
                    >
                        Create account
                    </button>
                </div>

                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    {mode === 'signup' && (
                        <div className={styles.field}>
                            <label htmlFor="login-name">Full name</label>
                            <input
                                id="login-name"
                                type="text"
                                placeholder="e.g. Divya Nagaraju"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                autoFocus
                                required
                            />
                        </div>
                    )}

                    <div className={styles.field}>
                        <label htmlFor="login-email">Email address</label>
                        <input
                            id="login-email"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoFocus={mode === 'signin'}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            placeholder={mode === 'signup' ? 'At least 6 characters' : 'Enter your password'}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className={styles.error} role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
                        {isSubmitting
                            ? 'Please wait...'
                            : mode === 'signin'
                              ? 'Sign in'
                              : 'Create account'}
                    </button>
                </form>
            </div>
        </main>
    )
}
