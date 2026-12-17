import { STUDIO_IDENTITY } from '../data/studioPortfolioData.js'
import styles from './StudioAbout.module.css'

const CAPABILITY_TAGS = [
    'React & JavaScript',
    'Vite & CSS Modules',
    'Three.js / R3F',
    'Java & Spring Boot',
    'PostgreSQL & Flyway',
    'Responsive UI/UX',
]

export default function StudioAbout() {
    return (
        <section id="about" className={styles.section} aria-labelledby="about-heading">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <div className={styles.leftCol}>
                        <p className={styles.eyebrow}>About LocalCraft Studio</p>
                        <h2 id="about-heading" className={styles.title}>
                            Building Digital Experiences With Purpose.
                        </h2>
                        <p className={styles.bodyText}>
                            LocalCraft Studio is a focused web design and development studio based in Hyderabad,
                            helping clinics, schools, and growing local businesses across India establish a credible,
                            modern presence online.
                        </p>
                        <p className={styles.bodyText}>
                            Rather than overwhelming small businesses with unnecessary complexity, we combine reusable,
                            config-driven frontend templates with clean engineering so websites stay affordable to
                            customize, pleasant on mobile, and ready for backend expansion.
                        </p>
                    </div>

                    <div className={styles.pillarsCol}>
                        <div className={styles.pillarCard}>
                            <h3>Development Philosophy</h3>
                            <p>
                                Every business deserves a clear, fast website tailored to real visitor actions—booking a
                                dental consultation, checking school admissions, or starting a WhatsApp conversation in one tap.
                            </p>
                        </div>

                        <div className={styles.pillarCard}>
                            <h3>Technology Capabilities</h3>
                            <p>
                                Frontend architectures in React, Vite, CSS Modules, and interactive 3D visuals paired with
                                Java Spring Boot REST APIs and PostgreSQL database readiness.
                            </p>
                            <div className={styles.tagsRow} aria-label="Core technologies">
                                {CAPABILITY_TAGS.map((tag) => (
                                    <span key={tag} className={styles.tag}>
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.pillarCard}>
                            <h3>Commitment to Quality &amp; Usability</h3>
                            <p>
                                Built with semantic HTML, accessible form validation, consistent spacing across viewports,
                                and honest direct communication ({STUDIO_IDENTITY.region}).
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
