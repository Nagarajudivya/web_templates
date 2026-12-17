import { useState } from 'react'
import styles from './Navbar.module.css'

export default function Navbar({ clinic }) {
    const [isOpen, setIsOpen] = useState(false)
    const closeMenu = () => setIsOpen(false)

    // Links are built from the sections: enabled, and with a navLabel.
    const links = clinic.sections.filter((s) => s.enabled && s.navLabel)

    return (
        <header className={styles.header}>
            <nav className={styles.nav} aria-label="Main navigation">
                <a href="#top" className={styles.brand} onClick={closeMenu}>
                    {clinic.logo ? (
                        <img src={clinic.logo} alt="" width="36" height="36" />
                    ) : (
                        <span className={styles.logoMark} aria-hidden="true">
              {clinic.name.charAt(0)}
            </span>
                    )}
                    <span className={styles.brandName}>{clinic.name}</span>
                </a>

                <button
                    type="button"
                    className={styles.toggle}
                    aria-expanded={isOpen}
                    aria-controls="primary-menu"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? 'Close' : 'Menu'}
                </button>

                <ul
                    id="primary-menu"
                    className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}
                >
                    {links.map((link) => (
                        <li key={link.id}>
                            <a href={`#${link.id}`} className={styles.link} onClick={closeMenu}>
                                {link.navLabel}
                            </a>
                        </li>
                    ))}
                    <li>
                        <a
                            href={`#${clinic.ctaTarget}`}
                            className={styles.cta}
                            onClick={closeMenu}
                        >
                            {clinic.ctaLabel}
                        </a>
                    </li>
                </ul>
            </nav>
        </header>
    )
}