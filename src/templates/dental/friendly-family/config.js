import heroImg from '../clinic-fresh/assets/unique/dental-family-smile-3d.svg'
import suiteImg from '../clinic-fresh/assets/unique/dental-kids-lounge-3d.svg'
import bracesImg from '../clinic-fresh/assets/unique/sunny-braces-3d.svg'
import teamCareImg from '../clinic-fresh/assets/unique/sunny-sunday-team-3d.svg'
import docAnanya from '../clinic-fresh/assets/doctor-ananya.svg'
import docRohan from '../clinic-fresh/assets/doctor-rohan.svg'
import docPriya from '../clinic-fresh/assets/doctor-priya.svg'

const friendlyFamilyConfig = {
    name: 'SunnyCare Family Dental',
    tagline: 'Gentle smiles for toddlers, teens, parents & grandparents',
    phone: { display: '+91 98490 44556', tel: '+919849044556' },
    whatsapp: '919849044556',
    email: 'care@sunnycarefamily.example',
    address: '84 Shalivahana Nagar, Behind Bus Depot, Dilsukhnagar, Hyderabad 500060',
    hours: [
        { days: 'Monday to Saturday', time: '9:00 AM to 7:30 PM' },
        { days: 'Sunday', time: '10:00 AM to 1:30 PM (Family Morning)' },
    ],
    hero: {
        badge: 'Kids & Parents Welcome',
        title: 'Happy dental visits for every generation in your family.',
        subtitle:
            'No scary jargon, no rushed appointments—just warm chairs, friendly faces, and clear guidance from your child’s first tooth to grandparent check-ups.',
        image: heroImg,
        imageAlt: 'Friendly dentist welcoming a smiling patient at SunnyCare Family Dental',
        perks: ['Play-corner waiting lounge', 'Weekend family slots', 'Zero surprise fees'],
    },
    ageGroups: [
        {
            id: 'kids',
            label: 'Kids (2–12)',
            headline: 'Calm, playful first visits',
            description: 'Show-and-tell check-ups, fluoride protection, and gentle cavity care at a child’s pace.',
            tips: ['Tell-Show-Do gentle introductions', 'Sealants for growing molars', 'No-tears preventive check-ups'],
        },
        {
            id: 'teens',
            label: 'Teens',
            headline: 'Confidence as smiles grow',
            description: 'Early orthodontic checks, clear aligners, and sports mouthguards for active school years.',
            tips: ['Growth-stage alignment checks', 'Custom sports mouthguards', 'Braces hygiene coaching'],
        },
        {
            id: 'adults',
            label: 'Parents & Adults',
            headline: 'Preventive & restorative ease',
            description: 'Evening and Saturday cleanings, tooth-coloured fillings, and painless root care.',
            tips: ['Routine scaling & polishing', 'Natural shade restorations', 'Same-week toothache relief'],
        },
        {
            id: 'seniors',
            label: 'Grandparents',
            headline: 'Comfortable lifelong chewing',
            description: 'Gentle gum maintenance, crowns, comfortable dentures, and ground-floor clinic access.',
            tips: ['Wheelchair-friendly ground access', 'Denture fit & comfort checks', 'Senior-friendly appointment pace'],
        },
    ],
    about: {
        image: suiteImg,
        imageAlt: 'Bright welcoming dental treatment suite',
        title: 'A neighbourhood clinic designed around comfort',
        text: 'We started SunnyCare Family Dental because families wanted one dependable place where children feel safe and busy parents can schedule back-to-back check-ups without hassle.',
    },
    services: [
        { icon: 'child', title: 'Kids First Visits', description: 'Warm, pressure-free check-ups tailored to toddlers and young children.' },
        { icon: 'sparkle', title: 'Family Cleanings', description: 'Gentle ultrasonic scaling and stain removal for fresher breath.' },
        { icon: 'tooth', title: 'Braces & Aligners', description: 'Straightening options clearly explained for teens and working adults.' },
        { icon: 'shield', title: 'Tooth-Coloured Fillings', description: 'Quick, durable repairs that blend seamlessly with your natural teeth.' },
        { icon: 'smile', title: 'Gentle Whitening', description: 'Safe brightening options assessed after checking gum and enamel health.' },
        { icon: 'implant', title: 'Crowns & Implants', description: 'Dependable replacements for worn or missing teeth.' },
    ],
    doctors: [
        { name: 'Dr. Priya Nair', role: 'Lead Paediatric Dentist', qualification: 'BDS, MDS (sample)', experience: '7 years', photo: docPriya, bio: 'Known for turning nervous first dental visits into cheerful high-fives.' },
        { name: 'Dr. Ananya Rao', role: 'Family & Restorative Dentist', qualification: 'BDS, MDS (sample)', experience: '15 years', photo: docAnanya, bio: 'Looks after parents and grandparents with gentle, clear care plans.' },
        { name: 'Dr. Rohan Mehta', role: 'Teen & Adult Orthodontist', qualification: 'BDS, MDS (sample)', experience: '9 years', photo: docRohan, bio: 'Designs comfortable braces and aligner journeys.' },
    ],
    why: [
        { icon: 'smile', title: 'Warm, Patient Team', description: 'We explain every tool before using it so kids and adults stay relaxed.' },
        { icon: 'clock', title: 'Sunday Morning Slots', description: 'Open Sunday mornings so school and office schedules stay uninterrupted.' },
        { icon: 'check', title: 'Honest Advice', description: 'Only the care your family genuinely needs—never pushy upsells.' },
    ],
    testimonials: [
        { name: 'Sample Mom K.', treatment: "Child's First Visit", text: 'My 5-year-old actually asked when we are visiting Dr. Priya again. Best family clinic experience we have had!' },
        { name: 'Sample Dad A.', treatment: 'Family Check-up', text: 'Booked back-to-back slots for my parents and kids on Saturday morning. Smooth, clean, and super friendly.' },
        { name: 'Sample Teen N.', treatment: 'Aligners', text: 'Everything was explained simply without complicated words. Super happy with my smile progress.' },
    ],
    galleryItems: [
        { id: 'sunny-family', title: 'Happy Multi-Generation Care', category: 'Family Care', image: heroImg, alt: 'Friendly coral and sage family dental care illustration', caption: 'Gentle visits tailored for toddlers, parents, and grandparents under one roof.' },
        { id: 'sunny-kids-lounge', title: 'Play-Corner Waiting Lounge', category: 'Clinic Lounge', image: suiteImg, alt: 'Cheerful kids waiting lounge illustration', caption: 'Colourful, calming waiting area that keeps young visitors relaxed.' },
        { id: 'sunny-braces', title: 'Teen Braces & Sports Guards', category: 'Orthodontics', image: bracesImg, alt: 'Teen dental aligners and braces illustration', caption: 'Clear alignment plans and protective sports guards for growing smiles.' },
        { id: 'sunny-sunday', title: 'Sunday Family Morning Clinic', category: 'Our Doctors', image: teamCareImg, alt: 'SunnyCare family dentist team visual', caption: 'Back-to-back weekend slots built around school and office calendars.' },
    ],
}

export default friendlyFamilyConfig
