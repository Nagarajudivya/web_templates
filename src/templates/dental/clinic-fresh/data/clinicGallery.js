import consultationImg from '../assets/dental-hero.jpg'
import receptionImg from '../assets/unique/brightsmile-lounge-3d.svg'
import treatmentSuiteImg from '../assets/dental-suite.svg'
import diagnosticsImg from '../assets/gallery-diagnostics.svg'
import sterilisationImg from '../assets/gallery-sterilisation.svg'
import doctorCareImg from '../assets/gallery-doctors-care.svg'
import smileTreatmentImg from '../assets/gallery-smile-treatment.svg'
import kidsCornerImg from '../assets/gallery-kids-corner.svg'

export const GALLERY_FILTERS = [
    'All',
    'Clinic Interior',
    'Dental Treatments',
    'Our Doctors',
    'Equipment',
]

// Separate configuration for Our Clinic Gallery. Replace or extend entries for new clinic clients.
export const CLINIC_GALLERY_ITEMS = [
    {
        id: 'consultation-smile',
        title: 'Patient Consultation & Smiling Care',
        category: 'Our Doctors',
        featured: true,
        image: consultationImg,
        alt: 'Friendly dentist consulting warmly with a smiling patient at BrightSmile Dental Care',
        caption:
            'Unhurried, conversational consultations where doctors explain every option clearly before care begins.',
    },
    {
        id: 'reception-lounge',
        title: 'Calm Reception & Waiting Lounge',
        category: 'Clinic Interior',
        featured: false,
        image: receptionImg,
        alt: 'Modern BrightSmile Dental Care reception desk and serene waiting area',
        caption:
            'A warm, welcoming reception designed to put first-time visitors and families at ease.',
    },
    {
        id: 'sunlit-treatment-room',
        title: 'Sunlit Treatment Room',
        category: 'Clinic Interior',
        featured: false,
        image: treatmentSuiteImg,
        alt: 'Clean minimalist dental treatment suite with ergonomic chair and natural daylight',
        caption:
            'Spacious, quiet dental suites engineered around relaxation and patient comfort.',
    },
    {
        id: '3d-digital-scanner',
        title: '3D Digital Diagnostics & Imaging',
        category: 'Equipment',
        featured: false,
        image: diagnosticsImg,
        alt: 'Soft 3D intraoral dental diagnostic imaging illustration',
        caption:
            'Low-dose digital X-rays and 3D scans reviewed clearly with every patient.',
    },
    {
        id: 'sterilisation-bay',
        title: 'Class-B Sterilisation & Hygiene Shield',
        category: 'Equipment',
        featured: false,
        image: sterilisationImg,
        alt: 'Sterilisation and clinical hygiene verification emblem illustration',
        caption:
            'Dedicated sterilisation room with individually sealed autoclave pouches for each appointment.',
    },
    {
        id: 'doctor-patient-care',
        title: 'Gentle Chairside Doctor Care',
        category: 'Our Doctors',
        featured: false,
        image: doctorCareImg,
        alt: 'Gentle dental care and specialist support illustration',
        caption:
            'Step-by-step chairside care and clear treatment guidance from experienced dentists.',
    },
    {
        id: 'aligners-whitening',
        title: 'Cosmetic Whitening & Smile Care',
        category: 'Dental Treatments',
        featured: false,
        image: smileTreatmentImg,
        alt: 'Gleaming 3D porcelain tooth cosmetic whitening illustration',
        caption:
            'Enamel-safe whitening, clear aligners, and conservative aesthetic restorations.',
    },
    {
        id: 'kids-waiting-corner',
        title: 'Family & Children’s Dentistry',
        category: 'Dental Treatments',
        featured: false,
        image: kidsCornerImg,
        alt: 'Friendly parent and baby tooth 3D illustration for family dentistry',
        caption:
            'Gentle, reassuring dental care designed for toddlers, kids, and parents.',
    },
]
