import { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import styles from './LoginModal.module.css'

export default function LoginModal() {
    const { isLoginOpen, closeLogin, login, register } = useAuth()
    const navigate = useNavigate()
    const { pathname } = useLocation()
    const [mode, setMode] = useState('signin')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [isSubmitting, setIsSubmitting] = useState(false)

    useEffect(() => {
        if (!isLoginOpen) return undefined
        const onKeyDown = (event) => {
            if (event.key === 'Escape') {
                closeLogin()
            }
        }
        window.addEventListener('keydown', onKeyDown)
        return () => window.removeEventListener('keydown', onKeyDown)
    }, [isLoginOpen, closeLogin])

    if (!isLoginOpen) return null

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
                navigate('/')
            }
        } catch (err) {
            setError(err?.message || 'Unable to sign in. Please try again.')
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <div
            className={styles.backdrop}
            role="dialog"
            aria-modal="true"
            aria-labelledby="auth-modal-title"
            onClick={closeLogin}
        >
            <div className={styles.modal} onClick={(event) => event.stopPropagation()}>
                <div className={styles.topBar}>
                    <div>
                        <p className={styles.eyebrow}>Account</p>
                        <h2 id="auth-modal-title" className={styles.title}>
                            {mode === 'signin' ? 'Sign in to continue' : 'Create your account'}
                        </h2>
                    </div>
                    <button
                        type="button"
                        className={styles.closeBtn}
                        onClick={closeLogin}
                        aria-label="Close login modal"
                    >
                        ✕
                    </button>
                </div>

                <div className={styles.tabs} role="tablist">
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
                            <label htmlFor="auth-name">Full name</label>
                            <input
                                id="auth-name"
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
                        <label htmlFor="auth-email">Email address</label>
                        <input
                            id="auth-email"
                            type="email"
                            placeholder="name@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            autoFocus={mode === 'signin'}
                            required
                        />
                    </div>

                    <div className={styles.field}>
                        <label htmlFor="auth-password">Password</label>
                        <input
                            id="auth-password"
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
        </div>
    )
}
