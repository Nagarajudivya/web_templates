import { useEffect, useRef, useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import styles from './UserBadge.module.css'

function getInitial(name) {
    return (name || 'U').trim().charAt(0).toUpperCase()
}

export default function UserBadge({ compact = false }) {
    const { user, logout } = useAuth()
    const [menuOpen, setMenuOpen] = useState(false)
    const wrapRef = useRef(null)

    useEffect(() => {
        if (!menuOpen) return undefined
        const handleOutside = (event) => {
            if (wrapRef.current && !wrapRef.current.contains(event.target)) {
                setMenuOpen(false)
            }
        }
        window.addEventListener('mousedown', handleOutside)
        return () => window.removeEventListener('mousedown', handleOutside)
    }, [menuOpen])

    if (!user) {
        return null
    }

    return (
        <div className={styles.wrap} ref={wrapRef}>
            <button
                type="button"
                className={`${styles.userTrigger} ${compact ? styles.compactTrigger : ''}`}
                onClick={() => setMenuOpen((open) => !open)}
                aria-expanded={menuOpen}
                aria-label={`Account menu for ${user.name}`}
            >
                <span className={styles.avatar} aria-hidden="true">
                    {getInitial(user.name)}
                </span>
                <span className={styles.userName}>{user.name}</span>
                <span className={styles.chevron} aria-hidden="true">▾</span>
            </button>

            {menuOpen && (
                <div className={styles.dropdown} role="menu">
                    <div className={styles.dropdownHeader}>
                        <p className={styles.dropdownName}>{user.name}</p>
                        <p className={styles.dropdownEmail}>{user.email}</p>
                    </div>
                    <button
                        type="button"
                        role="menuitem"
                        className={styles.signOutBtn}
                        onClick={() => {
                            setMenuOpen(false)
                            logout()
                        }}
                    >
                        Sign out
                    </button>
                </div>
            )}
        </div>
    )
}
