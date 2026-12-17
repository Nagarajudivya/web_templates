import { Component, Suspense, lazy, useEffect, useState, useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import dentalHeroImg from '../../templates/dental/clinic-fresh/assets/dental-hero.jpg'
import schoolImg from '../../assets/previews/school.jpg'
import GalleryIcon from '../../gallery/components/GalleryIcon.jsx'
import styles from './StudioHero.module.css'

const StudioHeroCanvas = lazy(() => import('./StudioHeroCanvas.jsx'))

class HeroCanvasBoundary extends Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false }
    }

    static getDerivedStateFromError() {
        return { hasError: true }
    }

    render() {
        if (this.state.hasError) {
            return this.props.fallback
        }
        return this.props.children
    }
}

function StaticDeviceFallback() {
    return (
        <div className={styles.fallbackStage} aria-hidden="true">
            <div className={styles.fallbackDesktop}>
                <img src={dentalHeroImg} alt="" />
            </div>
            <div className={styles.fallbackLaptop}>
                <img src={schoolImg} alt="" />
            </div>
        </div>
    )
}

const emptySubscribe = () => () => {}

export default function StudioHero() {
    const isClient = useSyncExternalStore(emptySubscribe, () => true, () => false)
    const [isCompact, setIsCompact] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false,
    )
    const [reducedMotion, setReducedMotion] = useState(() =>
        typeof window !== 'undefined'
            ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
            : false,
    )

    useEffect(() => {
        const mobileQuery = window.matchMedia('(max-width: 767px)')
        const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')

        const onMobileChange = (e) => setIsCompact(e.matches)
        const onMotionChange = (e) => setReducedMotion(e.matches)

        mobileQuery.addEventListener('change', onMobileChange)
        motionQuery.addEventListener('change', onMotionChange)
        return () => {
            mobileQuery.removeEventListener('change', onMobileChange)
            motionQuery.removeEventListener('change', onMotionChange)
        }
    }, [])

    return (
        <section id="home" className={styles.hero} aria-labelledby="hero-heading">
            <div className={styles.container}>
                <div className={styles.grid}>
                    <motion.div
                        className={styles.copyCol}
                        initial={reducedMotion ? false : { opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className={styles.badgeRow}>
                            <span className={styles.badge}>
                                <GalleryIcon name="sparkle" size={14} />
                                LocalCraft Studio · Hyderabad &amp; India
                            </span>
                        </div>

                        <h1 id="hero-heading" className={styles.title}>
                            Transform Your Business Into a{' '}
                            <span className={styles.accentText}>Remarkable Digital Experience.</span>
                        </h1>

                        <p className={styles.subtitle}>
                            Modern websites and customizable templates designed to help businesses stand out,
                            connect with customers and grow online.
                        </p>

                        <div className={styles.actions}>
                            <a href="#templates" className={styles.primaryBtn}>
                                Explore Templates
                                <GalleryIcon name="arrowRight" size={16} />
                            </a>
                            <a href="#contact" className={styles.secondaryBtn}>
                                Start Your Project
                            </a>
                        </div>

                        <ul className={styles.focusList} aria-label="Studio focus highlights">
                            <li>Dental Clinics &amp; Healthcare</li>
                            <li>Schools &amp; Educational Campuses</li>
                            <li>Custom React &amp; Spring Boot Builds</li>
                        </ul>
                    </motion.div>

                    <div className={styles.stageCol}>
                        <div className={styles.stageCard}>
                            <div className={styles.stageHeader}>
                                <span className={styles.stageChip}>Interactive 3D Studio</span>
                                <span className={styles.stageHint}>
                                    {isCompact ? 'Mobile-optimized scene' : 'Move cursor to explore'}
                                </span>
                            </div>

                            <div className={styles.canvasWrap}>
                                {isClient ? (
                                    <HeroCanvasBoundary fallback={<StaticDeviceFallback />}>
                                        <Suspense fallback={<StaticDeviceFallback />}>
                                            <StudioHeroCanvas
                                                isCompact={isCompact}
                                                reducedMotion={reducedMotion}
                                            />
                                        </Suspense>
                                    </HeroCanvasBoundary>
                                ) : (
                                    <StaticDeviceFallback />
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
