import heroImg from '../clinic-fresh/assets/unique/dental-futuristic-scan-3d.svg'
import suiteImg from '../clinic-fresh/assets/unique/dental-futuristic-cbct-3d.svg'
import cadcamImg from '../clinic-fresh/assets/unique/novadent-cadcam-3d.svg'
import alignerSimImg from '../clinic-fresh/assets/unique/novadent-aligner-sim-3d.svg'
import docAnanya from '../clinic-fresh/assets/doctor-ananya.svg'
import docRohan from '../clinic-fresh/assets/doctor-rohan.svg'
import docPriya from '../clinic-fresh/assets/doctor-priya.svg'

const techFuturisticConfig = {
    name: 'NovaDent 3D Digital Clinic',
    tagline: '3D intraoral scanning, digital smile simulation & precision dentistry',
    phone: { display: '+91 98483 55667', tel: '+919848355667' },
    whatsapp: '919848355667',
    email: 'hello@novadent3d.example',
    address: '204 Gaddiannaram Main Road, Opp. Dilsukhnagar Metro Exit B, Hyderabad 500060',
    hours: [
        { days: 'Monday to Saturday', time: '9:00 AM – 8:00 PM' },
        { days: 'Sunday', time: '10:00 AM – 2:00 PM' },
    ],
    hero: {
        badge: '3D DIGITAL DENTISTRY · CBCT & INTRAORAL SCAN',
        title: 'See your future smile in 3D before treatment starts.',
        subtitle:
            'No messy putty impressions. Using optical 3D scanners and computer-guided planning, NovaDent delivers faster, more accurate dental care.',
        image: heroImg,
        imageAlt: 'Digital dental consultation at NovaDent 3D Clinic',
        specs: [
            { value: '60 sec', label: 'Full-arch 3D optical scan' },
            { value: '0%', label: 'Traditional putty moulds' },
            { value: '20 µm', label: 'Digital crown fit tolerance' },
        ],
    },
    workflow: [
        { step: '01', title: 'Optical 3D Scan', text: 'A compact intraoral wand captures thousands of crisp 3D frames in under a minute.' },
        { step: '02', title: 'Smile Simulation', text: 'Inspect your teeth in 3D on-screen and preview alignment or restoration outcomes.' },
        { step: '03', title: 'Guided Precision', text: '3D-printed surgical guides and CAD/CAM ceramics ensure comfortable, exact fits.' },
    ],
    about: {
        image: suiteImg,
        imageAlt: 'Digital dental treatment suite',
        title: 'Digital accuracy meets calm human care',
        text: 'Technology is only helpful when it makes your visit easier. At NovaDent, digital scans replace uncomfortable moulds and let our doctors show you exactly what is happening on screen.',
    },
    services: [
        { tag: 'CAD/CAM', icon: 'scan', title: 'Same-Day Ceramic Crowns', description: 'Digital scan and precision-milled restorations without temporary crowns.' },
        { tag: '3D ORTHO', icon: 'tooth', title: '3D Clear Aligners', description: 'Stage-by-stage digital tooth movement previews before your aligners arrive.' },
        { tag: 'GUIDED 3D', icon: 'implant', title: 'Computer-Guided Implants', description: 'CBCT-mapped implant placement using custom 3D-printed surgical guides.' },
        { tag: 'LASER', icon: 'sparkle', title: 'Laser Hygiene & Whitening', description: 'Air-polishing biofilm care and controlled light-assisted brightening.' },
        { tag: 'DIAGNOSTIC', icon: 'shield', title: 'Low-Dose Digital Imaging', description: 'High-resolution diagnostics with reduced radiation exposure.' },
        { tag: 'FAMILY', icon: 'smile', title: 'Preventive Digital Tracking', description: 'Compare scans year-over-year to spot enamel wear early.' },
    ],
    doctors: [
        { name: 'Dr. Ananya Rao', role: 'Digital Prosthodontist', qualification: 'BDS, MDS · CAD/CAM (sample)', experience: '15 years', photo: docAnanya, bio: 'Leads CAD/CAM ceramic smile design and guided implant prosthetics.' },
        { name: 'Dr. Rohan Mehta', role: '3D Aligner Specialist', qualification: 'BDS, MDS (sample)', experience: '9 years', photo: docRohan, bio: 'Uses 3D biomechanical staging for predictable aligner results.' },
        { name: 'Dr. Priya Nair', role: 'Preventive & Paediatric Care', qualification: 'BDS, MDS (sample)', experience: '7 years', photo: docPriya, bio: 'Brings scan-guided preventive care to teens and young families.' },
    ],
    why: [
        { icon: 'scan', title: 'Impression-Free Scans', text: 'Comfortable optical scanning replaces messy gag-inducing trays.' },
        { icon: 'clock', title: 'Fewer Clinic Visits', text: 'Digital lab workflows cut turnaround time significantly.' },
        { icon: 'check', title: 'Visual Clarity', text: 'You see high-definition scans on screen alongside clear pricing.' },
    ],
    testimonials: [
        { name: 'Sample Patient K.', treatment: 'Same-Day Crown', text: 'Watched my tooth get scanned in 3D instead of biting into putty—quick, clean, and super accurate fit.' },
        { name: 'Sample Patient N.', treatment: '3D Aligners', text: 'Seeing the animated 3D tooth plan on the tablet convinced me immediately.' },
        { name: 'Sample Patient A.', treatment: 'Guided Implant', text: 'Fastest, gentlest dental experience I have ever had.' },
    ],
    galleryItems: [
        { id: 'novadent-scan', title: '60-Second Optical 3D Scan', category: '3D Diagnostics', image: heroImg, alt: 'Optical 3D intraoral dental scanner visual', caption: 'High-speed optical scanning captures crisp 3D arches with zero putty moulds.' },
        { id: 'novadent-cbct', title: 'CBCT Guided Implant Console', category: '3D Diagnostics', image: suiteImg, alt: '3D CBCT digital implant planning interface', caption: '3D bone-density mapping paired with custom printed surgical guides.' },
        { id: 'novadent-cadcam', title: 'Same-Day CAD/CAM Milling Bay', category: 'Digital Lab', image: cadcamImg, alt: 'Same-day CAD CAM ceramic milling unit graphic', caption: 'Milled biocompatible ceramic crowns fabricated cleanly in a single visit.' },
        { id: 'novadent-sim', title: 'Digital Aligner Stage Preview', category: 'Smile Simulation', image: alignerSimImg, alt: 'Digital orthodontic tooth staging monitor visual', caption: 'Animated stage-by-stage orthodontic movement previewed chairside.' },
    ],
}

export default techFuturisticConfig
