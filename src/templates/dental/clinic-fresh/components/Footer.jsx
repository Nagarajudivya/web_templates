import styles from '../styles/sections.module.css'

export default function Footer({ clinic }) {
    const links = clinic.sections.filter((s) => s.enabled && s.navLabel)

    return (
        <footer className={styles.footer}>
            <div className={`${styles.container} ${styles.footerInner}`}>
                <div>
                    <p className={styles.footerBrand}>{clinic.name}</p>
                    <p className={styles.footerText}>{clinic.tagline}</p>
                </div>

                <nav aria-label="Footer navigation">
                    <ul className={styles.footerLinks}>
                        {links.map((link) => (
                            <li key={link.id}>
                                <a href={`#${link.id}`}>{link.navLabel}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className={styles.container}>
                <p className={styles.footerLegal}>
                    © {new Date().getFullYear()} {clinic.name}. Demo website with fictional
                    content. Information on this site is general and is not medical advice.
                </p>
            </div>
        </footer>
    )
}