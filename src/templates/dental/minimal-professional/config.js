import heroImg from '../clinic-fresh/assets/unique/dental-minimal-swiss-3d.svg'
import suiteImg from '../clinic-fresh/assets/unique/dental-minimal-lab-3d.svg'
import endoImg from '../clinic-fresh/assets/unique/veritas-endo-3d.svg'
import restImg from '../clinic-fresh/assets/unique/veritas-restoration-3d.svg'
import docAnanya from '../clinic-fresh/assets/doctor-ananya.svg'
import docRohan from '../clinic-fresh/assets/doctor-rohan.svg'
import docPriya from '../clinic-fresh/assets/doctor-priya.svg'

const minimalConfig = {
    name: 'Veritas Dental Practice',
    tagline: 'Evidence-based dentistry with clear communication',
    phone: { display: '+91 98482 22334', tel: '+919848222334' },
    whatsapp: '919848222334',
    email: 'desk@veritasdental.example',
    address: '108 Kamalanagar Main Road, Chaitanyapuri, Dilsukhnagar, Hyderabad 500060',
    hours: [
        { days: 'Monday to Friday', time: '8:30 AM – 6:30 PM' },
        { days: 'Saturday', time: '9:00 AM – 2:00 PM' },
        { days: 'Sunday', time: 'Closed' },
    ],
    hero: {
        eyebrow: 'GENERAL & PREVENTIVE DENTISTRY',
        title: 'Straightforward dental care built on clinical precision.',
        subtitle:
            'No clutter, no guesswork. Comprehensive examinations, clear written plans, and dependable long-term oral healthcare.',
        image: heroImg,
        imageAlt: 'Veritas Dental Practice consultation',
    },
    about: {
        image: suiteImg,
        imageAlt: 'Minimalist treatment suite',
        summary:
            'Veritas Dental Practice focuses on conservative, evidence-based dentistry—preserving natural tooth structure whenever possible and explaining every option clearly.',
        standards: [
            { label: 'Average consultation', value: '30–40 minutes' },
            { label: 'Sterilisation protocol', value: 'Class-B Autoclave' },
            { label: 'Written treatment plan', value: 'Before any procedure' },
        ],
    },
    services: [
        { code: 'S-01', title: 'Comprehensive Oral Exam', duration: '35 min', description: 'Detailed tooth, gum, and bite assessment with digital X-rays when indicated.' },
        { code: 'S-02', title: 'Preventive Hygiene', duration: '40 min', description: 'Ultrasonic scaling, polishing, and tailored home-care guidance.' },
        { code: 'S-03', title: 'Composite Restorations', duration: '45 min', description: 'Conservative tooth-coloured cavity and wear repairs.' },
        { code: 'S-04', title: 'Root Canal Therapy', duration: '60 min', description: 'Magnification-assisted endodontic care to preserve natural teeth.' },
        { code: 'S-05', title: 'Orthodontic Aligners', duration: 'Consult', description: 'Structured alignment planning for adults and teens.' },
        { code: 'S-06', title: 'Implant Restoration', duration: 'Consult', description: 'Single and multi-tooth fixed replacement options.' },
    ],
    doctors: [
        { name: 'Dr. Ananya Rao', role: 'Lead Clinician', qualification: 'BDS, MDS (sample)', experience: '15 years', photo: docAnanya, bio: 'Conservative restorative care and diagnostics.' },
        { name: 'Dr. Rohan Mehta', role: 'Orthodontist', qualification: 'BDS, MDS (sample)', experience: '9 years', photo: docRohan, bio: 'Clear aligners and bite stability.' },
        { name: 'Dr. Priya Nair', role: 'Paediatric & Preventive', qualification: 'BDS, MDS (sample)', experience: '7 years', photo: docPriya, bio: 'Preventive care for children and families.' },
    ],
    why: [
        { title: 'Conservative Philosophy', text: 'We prioritise preserving healthy natural tooth structure.' },
        { title: 'On-Time Scheduling', text: 'Minimal waiting times respected across every weekday.' },
        { title: 'Clear Documentation', text: 'Digital images and written summaries shared after your visit.' },
    ],
    testimonials: [
        { name: 'Sample Patient J.', treatment: 'Check-up & Hygiene', text: 'Refreshing clarity. Everything was explained concisely with zero pressure.' },
        { name: 'Sample Patient T.', treatment: 'Composite Restoration', text: 'Clean clinic, punctual appointment, and very thorough follow-up.' },
        { name: 'Sample Patient P.', treatment: 'Root Canal', text: 'Calm, structured, and completely painless.' },
    ],
    galleryItems: [
        { id: 'veritas-exam', title: '01 / Structured Exam Suite', category: 'Clinical Bay', image: heroImg, alt: 'Swiss-grid structured clinical exam bay illustration', caption: 'Distraction-free diagnostics with digital X-rays and clear written summaries.' },
        { id: 'veritas-autoclave', title: '02 / Class-B Sterilisation Lab', category: 'Hygiene Protocol', image: suiteImg, alt: 'Class-B clinical hygiene protocol graphic', caption: 'Audited instrument cycles individually sealed before each patient visit.' },
        { id: 'veritas-endo', title: '03 / Magnification Endodontics', category: 'Equipment', image: endoImg, alt: 'Magnification optical root canal module graphic', caption: 'High-magnification conservative root care designed to preserve natural teeth.' },
        { id: 'veritas-comp', title: '04 / Composite Matrix Studio', category: 'Treatments', image: restImg, alt: 'Minimalist composite restoration comparison visual', caption: 'Natural tooth-conserving restorations completed cleanly on schedule.' },
    ],
}

export default minimalConfig
