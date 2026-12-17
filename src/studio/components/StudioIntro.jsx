import { motion } from 'framer-motion'
import { INTRO_HIGHLIGHTS, STUDIO_IDENTITY } from '../data/studioPortfolioData.js'
import dentalHeroImg from '../../templates/dental/clinic-fresh/assets/dental-hero.jpg'
import schoolImg from '../../assets/previews/school.jpg'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioIntro.module.css'

export default function StudioIntro() {
    return (
        <section id="intro" className={styles.section} aria-labelledby="intro-title">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <motion.div
                        className={styles.copyCol}
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.55 }}
                    >
                        <p className={styles.eyebrow}>Who We Are · {STUDIO_IDENTITY.region}</p>
                        <h2 id="intro-title" className={styles.title}>
                            Digital Experiences Built Around Your Business.
                        </h2>
                        <p className={styles.lead}>{STUDIO_IDENTITY.description}</p>

                        <ul className={styles.highlights}>
                            {INTRO_HIGHLIGHTS.map((point) => (
                                <li key={point}>
                                    <span className={styles.checkIcon} aria-hidden="true">
                                        <GalleryIcon name="check" size={14} />
                                    </span>
                                    <span>{point}</span>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        className={styles.mockupCol}
                        initial={{ opacity: 0, y: 28 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                    >
                        <div className={styles.mockupStack}>
                            <div className={styles.desktopFrame}>
                                <div className={styles.frameChrome}>
                                    <span />
                                    <span />
                                    <span />
                                    <p>brightsmile.example</p>
                                </div>
                                <img
                                    src={dentalHeroImg}
                                    alt="BrightSmile dental clinic website preview"
                                    loading="lazy"
                                />
                            </div>

                            <div className={styles.floatingCard}>
                                <div className={styles.frameChromeMini}>
                                    <span>Oakridge Campus</span>
                                </div>
                                <img
                                    src={schoolImg}
                                    alt="Oakridge school website template preview"
                                    loading="lazy"
                                />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
