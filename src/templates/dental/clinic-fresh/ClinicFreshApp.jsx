import { useSearchParams } from 'react-router-dom'
import clinicConfig from './config.js'
import sectionRegistry from './sectionRegistry.js'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import DemoTopBar from '../../../shared/components/DemoTopBar.jsx'
import { themeToCssVars } from '../../../shared/utils/themeToCssVars.js'
import styles from './styles/ClinicFresh.module.css'

export default function ClinicFreshApp() {
    const [searchParams] = useSearchParams()
    const isEmbedded = searchParams.get('embed') === '1'
    const themeVars = themeToCssVars(clinicConfig.theme)
    const visibleSections = clinicConfig.sections.filter((s) => s.enabled)

    return (
        <div className={styles.root} style={themeVars} id="top">
            <a className={styles.skipLink} href="#main">
                Skip to main content
            </a>

            {!isEmbedded && (
                <DemoTopBar
                    templateName="Clean & Modern"
                    category="Dental Clinics"
                    categoryPath="/categories/dental-clinics"
                    previewPath="/templates/clinic-fresh"
                />
            )}

            <Navbar clinic={clinicConfig} />

            <main id="main">
                {visibleSections.map((section) => {
                    const SectionComponent = sectionRegistry[section.type]
                    if (!SectionComponent) {
                        console.warn(`No component registered for section type "${section.type}"`)
                        return null
                    }
                    return (
                        <SectionComponent key={section.id} section={section} clinic={clinicConfig} />
                    )
                })}
            </main>

            <Footer clinic={clinicConfig} />
        </div>
    )
}