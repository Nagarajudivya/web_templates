import heroImage from './assets/dental-hero.jpg'
import aboutImage from './assets/unique/brightsmile-lounge-3d.svg'
import suiteImage from './assets/dental-suite.svg'
import diagnosticsImage from './assets/gallery-diagnostics.svg'
import serviceCheckupImage from './assets/service-checkup.svg'
import serviceCleaningImage from './assets/service-cleaning.svg'
import serviceWhiteningImage from './assets/gallery-smile-treatment.svg'
import serviceAlignersImage from './assets/service-aligners.svg'
import serviceImplantsImage from './assets/service-implants.svg'
import kidsDentistryImage from './assets/gallery-kids-corner.svg'
import doctorAnanyaPhoto from './assets/doctor-ananya.svg'
import doctorRohanPhoto from './assets/doctor-rohan.svg'
import doctorPriyaPhoto from './assets/doctor-priya.svg'
import { CLINIC_GALLERY_ITEMS, GALLERY_FILTERS } from './data/clinicGallery.js'

// ALL fictional demo data. This is the only file you edit for a new customer.
const clinicConfig = {
    name: 'BrightSmile Dental Care',
    tagline: 'Gentle, modern dental care for the whole family',
    logo: null, // later: import a logo image and put it here
    phone: { display: '+91 98480 43210', tel: '+919848043210' },
    whatsapp: '919848043210', // country code + number, no + or spaces
    email: 'hello@brightsmile.example',
    address: 'Plot 14, P&T Colony, Near Dilsukhnagar Metro Station, Hyderabad 500060',
    mapEmbedUrl: '', // paste a Google Maps "Embed a map" src URL here to show a map
    hours: [
        { days: 'Monday to Friday', time: '9:00 AM to 7:00 PM' },
        { days: 'Saturday', time: '9:00 AM to 2:00 PM' },
        { days: 'Sunday', time: 'Closed' },
    ],

    // Every key becomes a CSS variable: primaryDark -> --color-primary-dark
    theme: {
        primary: '#0b6e78',
        primaryDark: '#084f57',
        primaryLight: '#e3f2f4',
        accent: '#f4b740',
        surface: '#f3f8f9',
        text: '#1f2937',
        muted: '#4b5563',
    },

    ctaLabel: 'Book appointment',
    ctaTarget: 'appointment',

    hero: {
        eyebrow: 'Family and cosmetic dentistry',
        title: 'Healthy smiles start with gentle, modern care',
        subtitle:
            'From routine check-ups to cosmetic treatments, our friendly team explains every step so you always know what to expect.',
        primaryCta: 'Book appointment',
        secondaryCta: 'Call the clinic',
        badge: 'Welcoming new patients',
        image: heroImage,
        imageAlt: 'Dentist consulting warmly with a smiling patient inside BrightSmile Dental Care',
        stats: [
            { value: '15+', label: 'Years of experience' },
            { value: '3', label: 'Dentists on the team' },
            { value: '6', label: 'Treatment areas' },
        ],
    },

    about: {
        image: aboutImage,
        secondaryImage: suiteImage,
        imageAlt: 'BrightSmile Dental Care modern clinic reception lounge',
        secondaryAlt: 'Spotless sunlit dental treatment room',
        paragraphs: [
            'BrightSmile Dental Care is a neighbourhood clinic focused on clear communication, comfortable visits and careful treatment planning.',
            'We take time to listen, explain your options in plain language, and agree on a plan with you before any treatment begins.',
        ],
        highlights: [
            'Friendly, unhurried consultations',
            'Clear explanations of each option',
            'Modern, well-maintained equipment',
            'Child-friendly waiting area',
        ],
    },

    services: [
        { icon: 'shield', image: serviceCheckupImage, alt: '3D porcelain tooth with dental inspection mirror', title: 'General check-ups', description: 'Routine examinations to monitor your oral health and catch concerns early.' },
        { icon: 'sparkle', image: serviceCleaningImage, alt: '3D gleaming clean tooth illustration', title: 'Teeth cleaning', description: 'Professional scaling and polishing to remove plaque and surface stains.' },
        { icon: 'smile', image: serviceWhiteningImage, alt: '3D pearlescent tooth whitening illustration', title: 'Teeth whitening', description: 'Cosmetic whitening options discussed after assessing your teeth and gums.' },
        { icon: 'tooth', image: serviceAlignersImage, alt: '3D clear aligners and braces illustration', title: 'Braces and aligners', description: 'Orthodontic assessments for children and adults, with options explained clearly.' },
        { icon: 'implant', image: serviceImplantsImage, alt: '3D ceramic crown and titanium dental implant illustration', title: 'Dental implants', description: 'Consultations for replacing missing teeth, including suitability checks.' },
        { icon: 'child', image: kidsDentistryImage, alt: '3D family and children tooth illustration', title: "Children's dentistry", description: 'Gentle visits designed to help young patients feel at ease.' },
    ],

    doctors: [
        { name: 'Dr. Ananya Rao', role: 'Lead Dentist', qualification: 'BDS, MDS (sample)', experience: '15 years of practice', photo: doctorAnanyaPhoto, bio: 'Focuses on restorative and cosmetic dentistry with a patient-first approach.' },
        { name: 'Dr. Rohan Mehta', role: 'Orthodontist', qualification: 'BDS, MDS (sample)', experience: '9 years of practice', photo: doctorRohanPhoto, bio: 'Plans braces and aligner treatment for teens and adults.' },
        { name: 'Dr. Priya Nair', role: 'Paediatric Dentist', qualification: 'BDS, MDS (sample)', experience: '7 years of practice', photo: doctorPriyaPhoto, bio: 'Enjoys making first dental visits calm and positive for children.' },
    ],

    whyShowcase: {
        primaryImage: suiteImage,
        primaryAlt: 'Clean minimalist dental treatment suite',
        secondaryImage: diagnosticsImage,
        secondaryAlt: '3D digital dental diagnostics scan illustration',
        badge: 'Digital Diagnostics & Gentle Care',
    },

    why: [
        { icon: 'smile', title: 'Patient-first care', description: 'We listen first and recommend only what suits your needs.' },
        { icon: 'check', title: 'Transparent planning', description: 'You receive a clear explanation of options before you decide.' },
        { icon: 'shield', title: 'Hygiene standards', description: 'Instruments and surfaces are cleaned and sterilised between patients.' },
        { icon: 'clock', title: 'Convenient timings', description: 'Weekday and Saturday appointments to fit around work and school.' },
    ],

    // Fictional sample reviews for the demo only
    testimonials: [
        { name: 'Sample Patient A', treatment: 'Routine check-up', rating: 5, text: 'The team explained everything clearly and I never felt rushed. The clinic was spotless and welcoming.' },
        { name: 'Sample Patient B', treatment: "Children's visit", rating: 5, text: 'My daughter was nervous, but the dentist was patient and kind. She is happy to go back.' },
        { name: 'Sample Patient C', treatment: 'Teeth cleaning', rating: 5, text: 'Easy booking, on-time appointment and a friendly front desk. Very pleasant experience.' },
    ],

    gallery: {
        filters: GALLERY_FILTERS,
        items: CLINIC_GALLERY_ITEMS,
    },

    appointment: {
        image: aboutImage,
        imageAlt: 'BrightSmile Dental Care calm reception area',
        intro:
            'Share your details and preferred date. Our team will contact you to confirm a suitable time.',
    },

    contact: {
        image: suiteImage,
        imageAlt: 'BrightSmile Dental Care treatment suite',
    },

    // The page is built from this list, in this order.
    sections: [
        { id: 'home', type: 'hero', navLabel: null, enabled: true },
        { id: 'about', type: 'about', title: 'About our clinic', subtitle: 'Care built around comfort, clarity and trust.', navLabel: 'About', enabled: true },
        { id: 'services', type: 'services', title: 'Our services', subtitle: 'Dental care for every age, all under one roof.', navLabel: 'Services', enabled: true },
        { id: 'why', type: 'why', title: 'Why choose us', subtitle: 'What patients can expect when they visit.', navLabel: null, enabled: true },
        { id: 'gallery', type: 'gallery', title: 'Our clinic gallery', subtitle: 'Explore our modern treatment rooms, reception lounge, equipment, and caring team.', navLabel: 'Gallery', enabled: true },
        { id: 'doctors', type: 'doctors', title: 'Meet our doctors', subtitle: 'Experienced, approachable and always happy to answer questions.', navLabel: 'Doctors', enabled: true },
        { id: 'testimonials', type: 'testimonials', title: 'Patient stories', subtitle: 'Sample reviews shown for demonstration.', navLabel: 'Reviews', enabled: true },
        { id: 'appointment', type: 'appointment', title: 'Book an appointment', subtitle: 'Tell us what you need and we will get back to you.', navLabel: null, enabled: true },
        { id: 'contact', type: 'contact', title: 'Contact us', subtitle: 'We would love to hear from you.', navLabel: 'Contact', enabled: true },
    ],
}

export default clinicConfig