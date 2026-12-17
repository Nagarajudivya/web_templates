import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import studioConfig from '../data/studioConfig.js'
import GalleryIcon from './GalleryIcon.jsx'
import UserBadge from '../../shared/components/UserBadge.jsx'
import styles from './GalleryNavbar.module.css'

export default function GalleryNavbar() {
    const [isOpen, setIsOpen] = useState(false)
    const { pathname } = useLocation()
    const isHome = pathname === '/'

    const closeMenu = () => setIsOpen(false)

    return (
        <header className={styles.headerWrap}>
            <nav className={styles.navPill} aria-label="Gallery navigation">
                <Link to="/" className={styles.brand} onClick={closeMenu}>
                    <span className={styles.logoMark} aria-hidden="true">
                        <GalleryIcon name="sparkle" size={18} />
                    </span>
                    <span className={styles.brandSubtitle}>{studioConfig.tagline}</span>
                </Link>

                <ul
                    id="gallery-menu"
                    className={`${styles.menu} ${isOpen ? styles.menuOpen : ''}`}
                >
                    <li>
                        {isHome ? (
                            <a href="#templates" className={styles.link} onClick={closeMenu}>
                                Templates
                            </a>
                        ) : (
                            <Link to="/#templates" className={styles.link} onClick={closeMenu}>
                                Templates
                            </Link>
                        )}
                    </li>
                    <li>
                        <Link to="/categories/dental-clinics" className={styles.link} onClick={closeMenu}>
                            Dental
                        </Link>
                    </li>
                    <li>
                        <Link to="/sites/hospitals" className={styles.link} onClick={closeMenu}>
                            Healthcare
                        </Link>
                    </li>
                    <li>
                        <Link to="/sites/schools" className={styles.link} onClick={closeMenu}>
                            Education
                        </Link>
                    </li>
                    <li>
                        <Link to="/sites/hotels" className={styles.link} onClick={closeMenu}>
                            Hospitality
                        </Link>
                    </li>
                    <li>
                        {isHome ? (
                            <a href="#contact" className={styles.link} onClick={closeMenu}>
                                Contact
                            </a>
                        ) : (
                            <Link to="/#contact" className={styles.link} onClick={closeMenu}>
                                Contact
                            </Link>
                        )}
                    </li>
                </ul>

                <div className={styles.rightControls}>
                    <UserBadge />
                    <button
                        type="button"
                        className={styles.toggle}
                        aria-expanded={isOpen}
                        aria-controls="gallery-menu"
                        onClick={() => setIsOpen((open) => !open)}
                    >
                        {isOpen ? 'Close' : 'Menu'}
                    </button>
                </div>
            </nav>
        </header>
    )
}
