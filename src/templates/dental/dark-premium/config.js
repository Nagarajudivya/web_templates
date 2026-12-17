import studioPhoto from '../clinic-fresh/assets/dental-obsidian-3d.svg'
import suitePhoto from '../clinic-fresh/assets/unique/dental-obsidian-suite-3d.svg'
import laserPhoto from '../clinic-fresh/assets/unique/obsidian-laser-3d.svg'
import splintPhoto from '../clinic-fresh/assets/unique/obsidian-splint-3d.svg'
import docAnanya from '../clinic-fresh/assets/doctor-ananya.svg'
import docRohan from '../clinic-fresh/assets/doctor-rohan.svg'
import docPriya from '../clinic-fresh/assets/doctor-priya.svg'

const darkPremiumConfig = {
    name: 'Obsidian Smile Lounge',
    tagline: 'Private evening & weekend cosmetic dentistry',
    phone: { display: '+91 98481 77889', tel: '+919848177889' },
    whatsapp: '919848177889',
    email: 'lounge@obsidiansmile.example',
    address: 'Suite 9, NH 65 Dilsukhnagar Main Road, Near Metro Pillar 1528, Hyderabad 500060',
    hours: [
        { days: 'Tuesday to Saturday', time: '11:00 AM to 9:00 PM' },
        { days: 'Sunday', time: '11:00 AM to 5:00 PM' },
        { days: 'Monday', time: 'Private appointments' },
    ],
    hero: {
        eyebrow: 'NOCTURNAL & BESPOKE SMILE LOUNGE',
        title: 'Precision aesthetics in complete privacy.',
        subtitle:
            'Designed for busy professionals who value late-evening appointments, sound-proof private lounges, and artisan ceramic restorations.',
        image: studioPhoto,
        imageAlt: 'Obsidian Smile Lounge dark walnut and brass interior',
        metrics: [
            { value: '9 PM', label: 'Evening hours' },
            { value: '1:1', label: 'Private suite access' },
            { value: '3D', label: 'Same-day digital mockups' },
        ],
    },
    about: {
        image: suitePhoto,
        imageAlt: 'Private dental treatment bay',
        title: 'Unhurried artistry after work hours',
        paragraphs: [
            'Obsidian Smile Lounge pairs quiet evening scheduling with calibrated digital dentistry, removing bright clinical glare and crowded waiting rooms.',
            'Every patient meets directly with our lead prosthodontist to preview shade, proportion, and comfort before treatment begins.',
        ],
    },
    services: [
        { code: '01', title: 'Bespoke Veneers', description: 'Ultra-thin layered porcelain tailored for subtle, lifelike translucency.' },
        { code: '02', title: 'Laser Gum Contouring', description: 'Balanced symmetry around front teeth with gentle tissue healing.' },
        { code: '03', title: 'Titanium & Ceramic Implants', description: 'Guided surgical placement with custom zirconia crowns.' },
        { code: '04', title: 'Night-Guard & TMJ Care', description: 'Precision digital splints crafted for jaw relaxation and enamel protection.' },
        { code: '05', title: 'Stealth Clear Aligners', description: 'Discreet adult orthodontic plans mapped with 3D staging.' },
        { code: '06', title: 'Enamel-Safe Whitening', description: 'In-lounge sensitivity-buffered brightening sessions.' },
    ],
    doctors: [
        { name: 'Dr. Ananya Rao', role: 'Aesthetic Director', qualification: 'BDS, MDS (sample)', experience: '15 years', photo: docAnanya, bio: 'Specialises in minimal-prep ceramic veneers and full-arch design.' },
        { name: 'Dr. Rohan Mehta', role: 'Digital Orthodontist', qualification: 'BDS, MDS (sample)', experience: '9 years', photo: docRohan, bio: 'Plans discreet adult aligners and occlusal harmony.' },
        { name: 'Dr. Priya Nair', role: 'Preventive & Comfort Specialist', qualification: 'BDS, MDS (sample)', experience: '7 years', photo: docPriya, bio: 'Focuses on anxious-patient comfort and painless hygiene sessions.' },
    ],
    why: [
        { icon: 'clock', title: 'Open Until 9 PM', description: 'Schedule visits smoothly after office hours without taking leave.' },
        { icon: 'shield', title: 'Strict Sterilisation', description: 'Sealed single-use kits and audited air filtration in every lounge.' },
        { icon: 'check', title: 'Clear Phased Pricing', description: 'Detailed written treatment roadmap before your first step.' },
    ],
    testimonials: [
        { name: 'Sample Client V.', treatment: 'Evening Whitening & Veneers', text: 'Being able to visit at 7:30 PM in complete calm made all the difference. Unmatched attention to detail.' },
        { name: 'Sample Client D.', treatment: 'Night Guard & Implant', text: 'Sleek, quiet, and deeply reassuring from reception to final check.' },
        { name: 'Sample Client A.', treatment: 'Clear Aligners', text: 'Loved seeing the exact 3D progression before committing.' },
    ],
    galleryItems: [
        { id: 'obsidian-sculpt', title: 'Nocturnal Porcelain Aesthetics', category: 'Private Lounge', image: studioPhoto, alt: 'Obsidian dark and gold 3D tooth aesthetic sculpture', caption: 'Calibrated ceramic smile transformations inside an unhurried evening lounge.' },
        { id: 'obsidian-suite', title: 'Private Sound-Proof Suite', category: 'Private Lounge', image: suitePhoto, alt: 'Obsidian private treatment bay illustration', caption: 'Reserved 1:1 late-evening appointments with zero crowded waiting rooms.' },
        { id: 'obsidian-laser', title: 'Precision Laser Gum Contouring', category: 'Equipment', image: laserPhoto, alt: 'Gold-accent laser contouring system visual', caption: 'Gentle optical sculpting for balanced symmetry around front teeth.' },
        { id: 'obsidian-splint', title: 'Digital Night-Guard & TMJ Lab', category: 'Treatments', image: splintPhoto, alt: 'Precision digital TMJ occlusal splint graphic', caption: 'Custom 3D-milled occlusal guards protecting porcelain work and jaw joints.' },
    ],
}

export default darkPremiumConfig
