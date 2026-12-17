import dentalHeroImg from '../../templates/dental/clinic-fresh/assets/dental-hero.jpg'
import kindergartenImg from '../../assets/previews/kindergarten.jpg'
import orthopaedicImg from '../../assets/previews/orthopaedic.jpg'
import schoolImg from '../../assets/previews/school.jpg'
import restaurantImg from '../../assets/previews/restaurant.jpg'
import hotelImg from '../../assets/previews/hotel.jpg'
import hospitalImg from '../../assets/previews/hospital.jpg'
import collegeImg from '../../assets/previews/college.jpg'

// Level 1 business categories. Template counts are computed dynamically from registry.js.
export const CATEGORIES = [
    {
        id: 'Dental Clinics',
        slug: 'dental-clinics',
        primaryDemoPath: '/dental/clinic-fresh',
        name: 'Dental Clinics',
        singular: 'Dental Clinic',
        icon: 'tooth',
        image: dentalHeroImg,
        previewLayout: 'split-arch',
        previewHero: {
            brand: 'BRIGHTSMILE',
            eyebrow: 'FAMILY & COSMETIC DENTISTRY',
            headline: 'Healthy smiles begin here.',
            cta: 'Book appointment',
            secondaryCta: 'Explore clinic',
            bg: '#ffffff',
            accent: '#0b6e78',
            text: '#0f3940',
        },
        description:
            'Gentle, modern dental care websites with treatments, doctor profiles, clinic gallery, and instant booking.',
        featuredNote: '6 live dental styles',
    },
    {
        id: 'Kindergartens',
        slug: 'kindergartens',
        primaryDemoPath: '/sites/kindergartens',
        name: 'Kindergartens',
        singular: 'Kindergarten',
        icon: 'child',
        image: kindergartenImg,
        previewLayout: 'centered-light',
        previewHero: {
            brand: 'LITTLE SPROUTS',
            eyebrow: 'MONTESSORI & EARLY YEARS',
            headline: 'Find joy in every curious morning.',
            cta: 'Book a tour',
            secondaryCta: 'Programs',
            bg: '#f8f4ec',
            accent: '#b45309',
            text: '#1f241f',
        },
        description:
            'Warm, parent-friendly early-learning websites highlighting daily routines, classrooms, and campus tours.',
        featuredNote: 'Early learning & gallery',
    },
    {
        id: 'Orthopaedic Clinics',
        slug: 'orthopaedic-clinics',
        primaryDemoPath: '/sites/orthopaedic-clinics',
        name: 'Orthopaedic Clinics',
        singular: 'Orthopaedic Clinic',
        icon: 'bone',
        image: orthopaedicImg,
        previewLayout: 'full-bleed-dark',
        previewHero: {
            brand: 'KINESIS ORTHO',
            eyebrow: 'JOINT CARE & SPORTS REHAB',
            headline: 'Where every step feels effortless.',
            cta: 'Schedule consult',
            secondaryCta: 'Explore treatments',
            bg: '#0e2640',
            accent: '#ffffff',
            text: '#ffffff',
        },
        description:
            'Structured specialist clinic designs focused on joint care, sports rehabilitation, and consultations.',
        featuredNote: 'Clinical & rehab site',
    },
    {
        id: 'Schools',
        slug: 'schools',
        primaryDemoPath: '/sites/schools',
        name: 'Schools',
        singular: 'School',
        icon: 'book',
        image: schoolImg,
        previewLayout: 'split-dark',
        previewHero: {
            brand: 'OAKRIDGE ACADEMY',
            eyebrow: 'K-12 CBSE & CAMBRIDGE',
            headline: 'An inspiring campus. A timeless education.',
            cta: 'Admissions',
            secondaryCta: 'Campus tour',
            bg: '#131618',
            accent: '#d9b984',
            text: '#f5efe6',
        },
        description:
            'Trustworthy public school websites showcasing academics, campus facilities, leadership, and admissions.',
        featuredNote: 'Academic & campus site',
    },
    {
        id: 'Restaurants',
        slug: 'restaurants',
        primaryDemoPath: '/sites/restaurants',
        name: 'Restaurants',
        singular: 'Restaurant',
        icon: 'utensils',
        image: restaurantImg,
        previewLayout: 'full-bleed-dark',
        previewHero: {
            brand: 'SAFFRON & EMBER',
            eyebrow: 'WOOD-FIRED KITCHEN & BAR',
            headline: 'Crafted nightly over open flame.',
            cta: 'Reserve a table',
            secondaryCta: 'View menu',
            bg: '#23120c',
            accent: '#ffffff',
            text: '#ffffff',
        },
        description:
            'Appetizing menu-first dining sites with signature dishes, opening hours, and table reservations.',
        featuredNote: 'Bistro & dining site',
    },
    {
        id: 'Hotels',
        slug: 'hotels',
        primaryDemoPath: '/sites/hotels',
        name: 'Hotels',
        singular: 'Hotel',
        icon: 'building',
        image: hotelImg,
        previewLayout: 'split-dark',
        previewHero: {
            brand: 'SOLARA HORIZON',
            eyebrow: 'BOUTIQUE RESORT & SUITES',
            headline: 'An exceptional stay. A serene escape.',
            cta: 'Book your stay',
            secondaryCta: 'Explore suites',
            bg: '#101518',
            accent: '#d9b984',
            text: '#f5efe6',
        },
        description:
            'Hospitality and resort showcases presenting room suites, amenities, local guides, and direct bookings.',
        featuredNote: 'Resort & boutique site',
    },
    {
        id: 'Hospitals',
        slug: 'hospitals',
        primaryDemoPath: '/sites/hospitals',
        name: 'Hospitals',
        singular: 'Hospital',
        icon: 'hospital',
        image: hospitalImg,
        previewLayout: 'split-arch',
        previewHero: {
            brand: 'VERITAS CARE',
            eyebrow: '24/7 MULTI-SPECIALTY HOSPITAL',
            headline: 'Trusted care across every specialty.',
            cta: 'Book OPD visit',
            secondaryCta: 'Departments',
            bg: '#ffffff',
            accent: '#0f5e6e',
            text: '#0e343d',
        },
        description:
            'Accessible multi-department hospital sites built for emergency contacts, specialists, and OPD visits.',
        featuredNote: 'Multi-specialty site',
    },
    {
        id: 'Colleges',
        slug: 'colleges',
        primaryDemoPath: '/sites/colleges',
        name: 'Colleges',
        singular: 'College',
        icon: 'cap',
        image: collegeImg,
        previewLayout: 'centered-light',
        previewHero: {
            brand: 'CRESTVIEW INSTITUTE',
            eyebrow: 'ENGINEERING & MANAGEMENT',
            headline: 'Build your future on strong foundations.',
            cta: 'Apply now',
            secondaryCta: 'Programs',
            bg: '#f5f2eb',
            accent: '#263259',
            text: '#17203b',
        },
        description:
            'Institutional higher-education websites covering degree programs, campus life, placements, and admissions.',
        featuredNote: 'Institutional campus site',
    },
]

export function getCategoryBySlug(slug) {
    return CATEGORIES.find((category) => category.slug === slug)
}

export function getCategoryByName(name) {
    return CATEGORIES.find((category) => category.name === name || category.singular === name)
}

export const PROCESS_STEPS = [
    {
        step: '01',
        title: 'Choose a category & style',
        description:
            'Start with your industry, compare multiple visual directions, and preview them across desktop and mobile.',
    },
    {
        step: '02',
        title: 'Share your business details',
        description:
            'Send your clinic or business name, logo, phone, WhatsApp number, photos, services, and brand colours.',
    },
    {
        step: '03',
        title: 'Customise & review',
        description:
            'We update the configuration and visual identity for your brand and verify responsiveness on every screen size.',
    },
    {
        step: '04',
        title: 'Launch & maintain',
        description:
            'Publish on your domain with optional ongoing support for updates, seasonal offers, and new services.',
    },
]
