import { useCallback, useEffect, useState } from 'react'
import StudioNavbar from './components/StudioNavbar.jsx'
import StudioHero from './components/StudioHero.jsx'
import StudioIntro from './components/StudioIntro.jsx'
import StudioServices from './components/StudioServices.jsx'
import StudioIndustries from './components/StudioIndustries.jsx'
import StudioTemplates from './components/StudioTemplates.jsx'
import StudioWork from './components/StudioWork.jsx'
import StudioWhyAndProcess from './components/StudioWhyAndProcess.jsx'
import StudioAbout from './components/StudioAbout.jsx'
import StudioContact from './components/StudioContact.jsx'
import StudioFaq from './components/StudioFaq.jsx'
import StudioFooter from './components/StudioFooter.jsx'
import { STUDIO_IDENTITY } from './data/studioPortfolioData.js'
import styles from './StudioHomePage.module.css'

export default function StudioHomePage() {
    const [prefillState, setPrefillState] = useState({ key: 0, selection: null })

    useEffect(() => {
        document.title = `${STUDIO_IDENTITY.name} — ${STUDIO_IDENTITY.tagline}`
    }, [])

    const handleSelectService = useCallback((serviceTitle) => {
        setPrefillState((prev) => ({
            key: prev.key + 1,
            selection: { interestedService: serviceTitle },
        }))
    }, [])

    const handleCustomizeTemplate = useCallback((template) => {
        setPrefillState((prev) => ({
            key: prev.key + 1,
            selection: {
                businessCategory: template.category,
                interestedService: 'Website Template Customization',
                selectedTemplateSlug: template.slug,
            },
        }))
    }, [])

    return (
        <div className={styles.page}>
            <StudioNavbar />
            <main>
                <StudioHero />
                <StudioIntro />
                <StudioServices onSelectService={handleSelectService} />
                <StudioIndustries />
                <StudioTemplates onCustomizeTemplate={handleCustomizeTemplate} />
                <StudioWork />
                <StudioWhyAndProcess />
                <StudioAbout />
                <StudioContact
                    key={prefillState.key}
                    prefillSelection={prefillState.selection}
                />
                <StudioFaq />
            </main>
            <StudioFooter />
        </div>
    )
}
