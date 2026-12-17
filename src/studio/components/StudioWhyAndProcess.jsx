import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS_STEPS, WHY_CHOOSE_ITEMS } from '../data/studioPortfolioData.js'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioWhyAndProcess.module.css'

gsap.registerPlugin(ScrollTrigger)

export default function StudioWhyAndProcess() {
    const timelineRef = useRef(null)

    useEffect(() => {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        if (reduced || !timelineRef.current) return undefined

        const ctx = gsap.context(() => {
            gsap.from('[data-process-step]', {
                y: 26,
                opacity: 0,
                duration: 0.55,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'transform,opacity',
                scrollTrigger: {
                    trigger: timelineRef.current,
                    start: 'top 82%',
                    once: true,
                },
            })
        }, timelineRef)

        return () => ctx.revert()
    }, [])

    return (
        <>
            <section id="why-us" className={styles.section} aria-labelledby="why-heading">
                <div className={styles.container}>
                    <div className={styles.header}>
                        <p className={styles.eyebrow}>Why Choose Us</p>
                        <h2 id="why-heading" className={styles.title}>
                            Why Choose LocalCraft Studio?
                        </h2>
                        <p className={styles.subtitle}>
                            Thoughtful design paired with real engineering discipline—so your website looks modern today and stays maintainable tomorrow.
                        </p>
                    </div>

                    <ul className={styles.whyGrid}>
                        {WHY_CHOOSE_ITEMS.map((item, idx) => (
                            <li key={item.title} className={styles.whyCard}>
                                <div className={styles.whyTop}>
                                    <span className={styles.whyIndex}>{String(idx + 1).padStart(2, '0')}</span>
                                    <span className={styles.whyCheck} aria-hidden="true">
                                        <GalleryIcon name="check" size={14} />
                                    </span>
                                </div>
                                <h3 className={styles.whyTitle}>{item.title}</h3>
                                <p className={styles.whyDesc}>{item.description}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section id="process" className={styles.processSection} aria-labelledby="process-heading">
                <div className={styles.container}>
                    <div className={styles.header}>
                        <p className={styles.eyebrowAlt}>Our Development Process</p>
                        <h2 id="process-heading" className={styles.title}>
                            From Business Idea to Live Website in Five Clear Steps
                        </h2>
                    </div>

                    <ol ref={timelineRef} className={styles.timeline}>
                        {PROCESS_STEPS.map((step) => (
                            <li key={step.step} className={styles.stepCard} data-process-step>
                                <span className={styles.stepBadge}>{step.step}</span>
                                <h3 className={styles.stepTitle}>{step.title}</h3>
                                <p className={styles.stepDesc}>{step.description}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>
        </>
    )
}
