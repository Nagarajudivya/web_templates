import { useEffect, useState } from 'react'
import { STUDIO_IDENTITY, STUDIO_NAV_LINKS } from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioNavbar.module.css'

export default function StudioNavbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const [activeSection, setActiveSection] = useState('#home')

    useEffect(() => {
        const onScroll = () => {
            setScrolled(window.scrollY > 24)
            const sections = STUDIO_NAV_LINKS.map((item) => item.href.slice(1))
            let current = '#home'
            for (const id of sections) {
                const el = document.getElementById(id)
                if (el) {
                    const rect = el.getBoundingClientRect()
                    if (rect.top <= 140) {
                        current = `#${id}`
                    }
                }
            }
            setActiveSection(current)
        }

        window.addEventListener('scroll', onScroll, { passive: true })
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    const handleNavClick = () => {
        setMenuOpen(false)
    }

    return (
        <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ''}`}>
            <nav className={styles.nav} aria-label="Primary studio navigation">
                <a href="#home" className={styles.brand} onClick={handleNavClick}>
                    <span className={styles.logoMark} aria-hidden="true">
                        <GalleryIcon name="sparkle" size={16} />
                    </span>
                    <span className={styles.brandTextWrap}>
                        <span className={styles.brandName}>{STUDIO_IDENTITY.name}</span>
                        <span className={styles.brandTag}>Web Design Studio</span>
                    </span>
                </a>

                <ul id="studio-nav-menu" className={`${styles.navList} ${menuOpen ? styles.navListOpen : ''}`}>
                    {STUDIO_NAV_LINKS.map((link) => {
                        const isActive = activeSection === link.href
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className={`${styles.navLink} ${isActive ? styles.navLinkActive : ''}`}
                                    aria-current={isActive ? 'location' : undefined}
                                    onClick={handleNavClick}
                                >
                                    {link.label}
                                </a>
                            </li>
                        )
                    })}
                    <li className={styles.mobileOnlyItem}>
                        <a href="#contact" className={styles.ctaBtn} onClick={handleNavClick}>
                            Start a Project
                        </a>
                    </li>
                </ul>

                <div className={styles.actions}>
                    <a href="#contact" className={`${styles.ctaBtn} ${styles.desktopCta}`}>
                        Start a Project
                        <GalleryIcon name="arrowUpRight" size={15} />
                    </a>
                    <button
                        type="button"
                        className={styles.menuToggle}
                        aria-expanded={menuOpen}
                        aria-controls="studio-nav-menu"
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        onClick={() => setMenuOpen((prev) => !prev)}
                    >
                        {menuOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </nav>
        </header>
    )
}
