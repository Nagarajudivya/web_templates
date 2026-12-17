import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const SESSION_KEY = 'template_universe_auth_user'
const ACCOUNTS_KEY = 'template_universe_auth_accounts'

function loadAccounts() {
    try {
        const raw = window.localStorage.getItem(ACCOUNTS_KEY)
        if (!raw) return []
        const parsed = JSON.parse(raw)
        return Array.isArray(parsed) ? parsed : []
    } catch {
        return []
    }
}

function saveAccounts(accounts) {
    try {
        window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
    } catch {
        // Ignore storage quota errors cleanly
    }
}

function loadStoredUser() {
    try {
        const raw = window.localStorage.getItem(SESSION_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw)
        if (!parsed || !parsed.email || !parsed.name) return null
        // Only keep an active session if the account actually exists in registered accounts
        const accounts = loadAccounts()
        const normalizedEmail = parsed.email.trim().toLowerCase()
        const matchingAccount = accounts.find((acc) => acc.email === normalizedEmail)
        if (!matchingAccount) {
            window.localStorage.removeItem(SESSION_KEY)
            return null
        }
        return {
            id: matchingAccount.id,
            name: matchingAccount.name,
            email: matchingAccount.email,
            signedInAt: parsed.signedInAt || new Date().toISOString(),
        }
    } catch {
        return null
    }
}

async function hashPassword(password) {
    if (window.crypto && window.crypto.subtle) {
        const encoded = new TextEncoder().encode(`tu-v1:${password}`)
        const digest = await window.crypto.subtle.digest('SHA-256', encoded)
        return Array.from(new Uint8Array(digest))
            .map((byte) => byte.toString(16).padStart(2, '0'))
            .join('')
    }
    // Deterministic fallback for non-secure contexts where crypto.subtle is absent
    let hash = 2166136261
    for (let i = 0; i < password.length; i += 1) {
        hash ^= password.charCodeAt(i)
        hash = Math.imul(hash, 16777619)
    }
    return `fallback-${(hash >>> 0).toString(16)}`
}

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
    const [user, setUser] = useState(loadStoredUser)
    const [isLoginOpen, setIsLoginOpen] = useState(false)

    const persistSession = useCallback((account) => {
        const sessionUser = {
            id: account.id,
            name: account.name,
            email: account.email,
            signedInAt: new Date().toISOString(),
        }
        setUser(sessionUser)
        try {
            window.localStorage.setItem(SESSION_KEY, JSON.stringify(sessionUser))
        } catch {
            // Ignore storage quota errors cleanly
        }
        setIsLoginOpen(false)
        return sessionUser
    }, [])

    const register = useCallback(
        async ({ name, email, password }) => {
            const cleanName = (name || '').trim()
            const cleanEmail = (email || '').trim().toLowerCase()
            const rawPassword = password || ''

            if (cleanName.length < 2) {
                throw new Error('Please enter your full name (at least 2 characters).')
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                throw new Error('Please enter a valid email address.')
            }
            if (rawPassword.length < 6) {
                throw new Error('Password must be at least 6 characters.')
            }

            const accounts = loadAccounts()
            if (accounts.some((acc) => acc.email === cleanEmail)) {
                throw new Error('An account with this email already exists. Please sign in instead.')
            }

            const passwordHash = await hashPassword(rawPassword)
            const newAccount = {
                id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
                name: cleanName,
                email: cleanEmail,
                passwordHash,
                createdAt: new Date().toISOString(),
            }

            saveAccounts([...accounts, newAccount])
            return persistSession(newAccount)
        },
        [persistSession],
    )

    const login = useCallback(
        async ({ email, password }) => {
            const cleanEmail = (email || '').trim().toLowerCase()
            const rawPassword = password || ''

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
                throw new Error('Please enter a valid email address.')
            }
            if (!rawPassword) {
                throw new Error('Please enter your password.')
            }

            const accounts = loadAccounts()
            const matchingAccount = accounts.find((acc) => acc.email === cleanEmail)
            if (!matchingAccount) {
                throw new Error('No account found for this email. Please create an account first.')
            }

            const enteredHash = await hashPassword(rawPassword)
            if (enteredHash !== matchingAccount.passwordHash) {
                throw new Error('Incorrect password. Please check your password and try again.')
            }

            return persistSession(matchingAccount)
        },
        [persistSession],
    )

    const logout = useCallback(() => {
        setUser(null)
        try {
            window.localStorage.removeItem(SESSION_KEY)
        } catch {
            // Ignore storage access errors cleanly
        }
    }, [])

    const openLogin = useCallback(() => setIsLoginOpen(true), [])
    const closeLogin = useCallback(() => setIsLoginOpen(false), [])

    const value = useMemo(
        () => ({
            user,
            isAuthenticated: Boolean(user),
            isLoginOpen,
            register,
            login,
            logout,
            openLogin,
            closeLogin,
        }),
        [user, isLoginOpen, register, login, logout, openLogin, closeLogin],
    )

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const ctx = useContext(AuthContext)
    if (!ctx) {
        throw new Error('useAuth must be used inside AuthProvider')
    }
    return ctx
}
