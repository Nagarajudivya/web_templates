import studioPhoto from '../../../assets/previews/dental-premium.jpg'
import suitePhoto from '../clinic-fresh/assets/unique/dental-luxury-chair-3d.svg'
import veneersPhoto from '../clinic-fresh/assets/unique/aurelia-veneers-3d.svg'
import implantPhoto from '../clinic-fresh/assets/unique/aurelia-implant-3d.svg'
import docAnanya from '../clinic-fresh/assets/doctor-ananya.svg'
import docRohan from '../clinic-fresh/assets/doctor-rohan.svg'
import docPriya from '../clinic-fresh/assets/doctor-priya.svg'

const premiumLuxuryConfig = {
    name: 'Aurelia Dental Atelier',
    tagline: 'Bespoke cosmetic, implant & restorative dentistry',
    phone: { display: '+91 98480 11220', tel: '+919848011220' },
    whatsapp: '919848011220',
    email: 'concierge@aureliadental.example',
    address: '2nd Floor, Sai Nagar Main Road, Near Chaitanyapuri Metro, Dilsukhnagar, Hyderabad 500060',
    hours: [
        { days: 'Monday to Friday', time: '10:00 AM to 7:30 PM' },
        { days: 'Saturday', time: '10:00 AM to 4:00 PM' },
        { days: 'Sunday', time: 'By prior consultation' },
    ],
    hero: {
        eyebrow: 'PRIVATE COSMETIC & IMPLANT DENTISTRY',
        title: 'Thoughtful dentistry crafted like hospitality.',
        subtitle:
            'In a calm, stone-and-walnut studio designed to remove clinical anxiety, our specialists craft natural, lasting smiles with unhurried precision.',
        primaryCta: 'Request private consultation',
        secondaryCta: 'Speak with concierge',
        heroImage: studioPhoto,
        heroAlt: 'Aurelia Dental Atelier serene travertine and walnut reception lounge',
        highlights: [
            { value: '45 min', label: 'Unhurried first consultations' },
            { value: '100%', label: 'Digital smile preview before care' },
            { value: 'Private', label: 'Sound-insulated treatment suites' },
        ],
    },
    about: {
        image: suitePhoto,
        imageAlt: 'Private sunlit treatment suite inside Aurelia Dental Atelier',
        title: 'Architecture built for calm, care built on clarity.',
        paragraphs: [
            'Every detail at Aurelia Dental Atelier—from warm acoustic panelling to single-patient scheduling—is designed so your visit feels unhurried and deeply personal.',
            'Before recommending any treatment, we capture high-resolution scans and review every option transparently with you.',
        ],
        pillars: [
            { numeral: 'I', title: 'Natural Aesthetics', text: 'Shade-matched porcelain veneers and restorations tailored to your facial harmony.' },
            { numeral: 'II', title: 'Gentle Protocols', text: 'Warm numbing gels, quiet handpieces, and calm pacing for anxious visitors.' },
            { numeral: 'III', title: 'Single-Visit Comfort', text: 'Coordinated specialist scheduling so fewer appointments achieve lasting results.' },
        ],
    },
    services: [
        { group: 'Cosmetic', icon: 'sparkle', title: 'Porcelain Veneers', description: 'Ultra-thin handcrafted ceramics designed for subtle, natural-looking smile refinement.' },
        { group: 'Cosmetic', icon: 'smile', title: 'Clinical Whitening', description: 'Enamel-safe shade brightening preceded by sensitivity evaluation and polishing.' },
        { group: 'Restorative', icon: 'implant', title: 'Guided Dental Implants', description: '3D-planned titanium and zirconia implants restoring function and natural contour.' },
        { group: 'Cosmetic', icon: 'tooth', title: 'Invisible Aligners', description: 'Discreet orthodontic tooth alignment monitored digitally at every milestone.' },
        { group: 'Restorative', icon: 'shield', title: 'Ceramic Crowns & Inlays', description: 'Biocompatible metal-free restorations milled for exact bite comfort.' },
        { group: 'Preventive', icon: 'check', title: 'Executive Oral Wellness', description: 'Comprehensive gum health assessment, biofilm therapy, and preventive maintenance.' },
    ],
    doctors: [
        { name: 'Dr. Ananya Rao', role: 'Principal Prosthodontist', qualification: 'BDS, MDS · Aesthetic Dentistry (sample)', experience: '15 years', photo: docAnanya, bio: 'Specialises in full-mouth rehabilitation and natural porcelain smile design.' },
        { name: 'Dr. Rohan Mehta', role: 'Aligner & Bite Specialist', qualification: 'BDS, MDS · Orthodontics (sample)', experience: '9 years', photo: docRohan, bio: 'Combines digital orthodontics with balanced jaw-joint aesthetics.' },
        { name: 'Dr. Priya Nair', role: 'Preventive & Family Care', qualification: 'BDS, MDS (sample)', experience: '7 years', photo: docPriya, bio: 'Guides calm preventive care for adults, teens, and sensitive patients.' },
    ],
    why: [
        { icon: 'clock', title: 'Zero Waiting Room Crowds', description: 'Appointments are spaced generously so suites are prepared exclusively for you.' },
        { icon: 'shield', title: 'Hospital-Grade Sterilisation', description: 'Class-B autoclave cycles and individually sealed instruments for every patient.' },
        { icon: 'check', title: 'Transparent Fee Plans', description: 'Clear written treatment sequences and phased options before any work starts.' },
    ],
    testimonials: [
        { name: 'Sample Guest M.', treatment: 'Porcelain Veneers', text: 'It felt more like visiting a quiet boutique hotel than a clinic. Every step was explained clearly and the result looks completely natural.' },
        { name: 'Sample Guest R.', treatment: 'Guided Implant', text: 'I used to dread dental visits. The calm suite and patient pacing changed everything for me.' },
        { name: 'Sample Guest S.', treatment: 'Clear Aligners', text: 'Seeing my digital preview on day one gave me complete confidence in the plan.' },
    ],
    galleryItems: [
        { id: 'aurelia-lounge', title: 'Travertine Reception Lounge', category: 'Atelier', image: studioPhoto, alt: 'Aurelia Dental Atelier travertine and walnut lounge', caption: 'Quiet acoustic reception designed like a boutique hospitality lounge.' },
        { id: 'aurelia-suite', title: 'Private Cosmetic Suite', category: 'Atelier', image: suitePhoto, alt: 'Champagne-gold luxury dental suite', caption: 'Sound-insulated private suites scheduled for one patient at a time.' },
        { id: 'aurelia-veneers', title: 'Porcelain Shade Studio', category: 'Cosmetic Care', image: veneersPhoto, alt: 'Porcelain veneer shade selection palette', caption: 'Layered ultra-thin ceramics colour-matched to your natural enamel.' },
        { id: 'aurelia-implant', title: 'Zirconia Implant Architecture', category: 'Restorative', image: implantPhoto, alt: 'Ceramic crown and titanium implant illustration', caption: 'Guided single-tooth and full-arch restorative craftsmanship.' },
    ],
}

export default premiumLuxuryConfig
