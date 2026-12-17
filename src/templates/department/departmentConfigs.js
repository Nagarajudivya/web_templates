import kindergartenImg from '../../assets/previews/kindergarten.jpg'
import kidsBlocksImg from '../../assets/departments/kids-blocks-3d.svg'
import kidsArtStudioImg from '../../assets/departments/kids-art-studio-3d.svg'
import kidsPlaygroundImg from '../../assets/departments/kids-playground-3d.svg'
import kidsReadingImg from '../../assets/departments/kids-reading-3d.svg'

import orthopaedicImg from '../../assets/previews/orthopaedic.jpg'
import orthoJointImg from '../../assets/departments/ortho-joint-3d.svg'
import orthoRehabImg from '../../assets/departments/ortho-rehab-3d.svg'
import orthoSpineImg from '../../assets/departments/ortho-spine-3d.svg'
import orthoXrayImg from '../../assets/departments/ortho-xray-3d.svg'
import orthoSportsImg from '../../assets/previews/ortho-sports.jpg'

import schoolImg from '../../assets/previews/school.jpg'
import schoolClassroomImg from '../../assets/departments/school-classroom.jpg'
import campusStemImg from '../../assets/departments/campus-stem-3d.svg'
import schoolLabImg from '../../assets/departments/school-lab-3d.svg'
import schoolSportsImg from '../../assets/departments/school-sports-3d.svg'

import restaurantImg from '../../assets/previews/restaurant.jpg'
import restaurantDiningImg from '../../assets/departments/restaurant-dining.jpg'
import restaurantFlatbreadsImg from '../../assets/departments/restaurant-flatbreads.jpg'
import restaurantDessertsImg from '../../assets/departments/restaurant-desserts-3d.svg'
import restaurantPatioImg from '../../assets/departments/restaurant-patio-3d.svg'

import hotelImg from '../../assets/previews/hotel.jpg'
import hotelSuiteImg from '../../assets/departments/hotel-suite-3d.svg'
import hotelLobbyImg from '../../assets/departments/hotel-lobby-3d.svg'
import hotelVerandaImg from '../../assets/departments/hotel-veranda-3d.svg'
import hotelGardenImg from '../../assets/departments/hotel-garden-3d.svg'
import hotelHeritageImg from '../../assets/previews/hotel-heritage.jpg'

import hospitalImg from '../../assets/previews/hospital.jpg'
import hospitalWellnessImg from '../../assets/previews/hospital-wellness.jpg'
import hospitalCareImg from '../../assets/departments/hospital-care-3d.svg'
import hospitalEmergencyImg from '../../assets/departments/hospital-emergency-3d.svg'
import hospitalRadiologyImg from '../../assets/departments/hospital-radiology-3d.svg'
import hospitalWardImg from '../../assets/departments/hospital-ward-3d.svg'
import hospitalLabImg from '../../assets/departments/hospital-lab-3d.svg'
import hospitalPaediatricsImg from '../../assets/departments/hospital-paediatrics-3d.svg'

import collegeImg from '../../assets/previews/college.jpg'
import collegeGradImg from '../../assets/departments/college-grad-3d.svg'
import collegeLibraryImg from '../../assets/departments/college-library-3d.svg'
import collegeCodingLabImg from '../../assets/departments/college-coding-lab-3d.svg'
import collegeRoboticsImg from '../../assets/departments/college-robotics-3d.svg'
import collegeAuditoriumImg from '../../assets/departments/college-auditorium-3d.svg'
import collegeQuadImg from '../../assets/departments/college-quad-3d.svg'

// Unique dedicated SVG assets for distinct 2nd templates per category (zero image reuse)
import oakwoodBotanicalImg from '../../assets/departments/unique/oakwood-botanical-garden-3d.svg'
import oakwoodShelfImg from '../../assets/departments/unique/oakwood-wooden-shelf-3d.svg'
import oakwoodClayImg from '../../assets/departments/unique/oakwood-clay-table-3d.svg'
import oakwoodHerbImg from '../../assets/departments/unique/oakwood-herb-planter-3d.svg'
import stridewellGaitImg from '../../assets/departments/unique/stridewell-gait-lab-3d.svg'
import stridewellAclImg from '../../assets/departments/unique/stridewell-acl-strength-3d.svg'
import oakridgeLibraryImg from '../../assets/departments/unique/oakridge-library-3d.svg'
import horizonRoboticsImg from '../../assets/departments/unique/horizon-robotics-3d.svg'
import horizonCodingImg from '../../assets/departments/unique/horizon-coding-studio-3d.svg'
import horizonTrackImg from '../../assets/departments/unique/horizon-track-3d.svg'
import saffronGrillImg from '../../assets/departments/unique/saffron-grill-3d.svg'
import verdantConservatoryImg from '../../assets/departments/unique/verdant-conservatory-3d.svg'
import verdantPastryImg from '../../assets/departments/unique/verdant-pastry-3d.svg'
import verdantPouroverImg from '../../assets/departments/unique/verdant-pourover-3d.svg'
import deccanSuiteImg from '../../assets/departments/unique/deccan-manor-suite-3d.svg'
import deccanLanternImg from '../../assets/departments/unique/deccan-courtyard-lantern-3d.svg'
import deccanDiningImg from '../../assets/departments/unique/deccan-dining-3d.svg'
import auroraMaternityImg from '../../assets/departments/unique/aurora-maternity-suite-3d.svg'
import auroraEchoImg from '../../assets/departments/unique/aurora-heart-echo-3d.svg'
import auroraBabyImg from '../../assets/departments/unique/aurora-baby-lounge-3d.svg'
import deccanDesignStudioImg from '../../assets/departments/unique/deccan-design-studio-3d.svg'
import deccanArchExhibitionImg from '../../assets/departments/unique/deccan-arch-exhibition-3d.svg'
import deccanTypographyImg from '../../assets/departments/unique/deccan-typography-lab-3d.svg'

const departmentConfigs = {
    'kindergartens': {
        categoryName: 'Kindergartens',
        categorySlug: 'kindergartens',
        previewPath: '/templates/kindergarten-playful',
        name: 'Little Sprouts Kindergarten',
        tagline: 'Warm, play-based early years learning for ages 2 to 6',
        ctaLabel: 'Book Campus Tour',
        servicesNavLabel: 'Programs',
        teamNavLabel: 'Educators',
        servicesEyebrow: 'Early Years Curriculum',
        servicesTitle: 'Age-Matched Learning Programs',
        galleryTitle: 'Inside Our Classrooms & Play Spaces',
        teamEyebrow: 'Caring Mentors',
        teamTitle: 'Meet Our Early Years Educators',
        testimonialsTitle: 'What Parents Say',
        enquiryTitle: 'Schedule a Parent Tour',
        enquiryIntro: 'Come see our sunlit classrooms, meet the teachers, and ask about admissions for the upcoming term.',
        phone: { display: '+91 98484 22334', tel: '+919848422334' },
        whatsapp: '919848422334',
        email: 'admissions@littlesprouts.example',
        address: '19 Venkatapuram Colony, P&T Colony Road, Dilsukhnagar, Hyderabad 500060',
        hours: [
            { days: 'Monday to Friday', time: '8:30 AM – 3:30 PM' },
            { days: 'Saturday Tours', time: '9:30 AM – 1:00 PM' },
        ],
        theme: {
            primary: '#d96b27',
            primaryDark: '#a84e17',
            primaryLight: '#fff3e8',
            surface: '#fdf8f2',
            text: '#29221a',
            muted: '#5e5347',
        },
        hero: {
            eyebrow: 'EARLY LEARNING & MONTESSORI',
            title: 'Where curious young minds bloom every morning.',
            subtitle: 'Sunlit Montessori rooms, caring educators, and joyful sensory play designed to build confidence and curiosity.',
            badge: 'Admissions Open',
            image: kindergartenImg,
            imageAlt: 'Sunlit Montessori kindergarten classroom with wooden furniture',
            stats: [
                { value: '1:8', label: 'Teacher-to-child ratio' },
                { value: '2–6 yrs', label: 'Age groups' },
                { value: '100%', label: 'CCTV & child-safe campus' },
            ],
        },
        about: {
            image: kidsArtStudioImg,
            imageAlt: 'Creative art and watercolour sensory studio for toddlers',
            title: 'Safe spaces designed for little explorers',
            paragraphs: [
                'Every corner of Little Sprouts is sized for children—natural wooden toys, low bookshelves, and abundant daylight.',
                'Parents receive weekly photo updates and gentle milestone check-ins throughout the school year.',
            ],
            highlights: [
                'Certified Montessori & play-way educators',
                'Non-toxic wooden learning materials',
                'Clean indoor reading & nap nooks',
                'Daily parent communication updates',
            ],
        },
        services: [
            { icon: 'child', title: 'Playgroup (2–3 yrs)', description: 'Gentle separation, music, sensory play, and social confidence.' },
            { icon: 'sparkle', title: 'Nursery (3–4 yrs)', description: 'Storytelling, early numeracy, art, and motor-skill stations.' },
            { icon: 'smile', title: 'Junior KG (4–5 yrs)', description: 'Phonics readiness, nature projects, and joyful group activities.' },
            { icon: 'check', title: 'Senior KG (5–6 yrs)', description: 'Reading fluency, curiosity science, and primary school readiness.' },
        ],
        gallery: [
            { title: 'Sensory Play & Learning Blocks', category: 'Classrooms', image: kidsBlocksImg, alt: 'Soft 3D sensory learning blocks', caption: 'Hands-on Montessori shapes, colours, and joyful motor-skill stations.' },
            { title: 'Outdoor Sensory Play Garden', category: 'Play Areas', image: kidsPlaygroundImg, alt: 'Safe wooden kindergarten play slide and turf garden', caption: 'Shaded morning play turf with gentle wooden slides and movement games.' },
            { title: 'Storybook & Circle Time Nook', category: 'Reading Corner', image: kidsReadingImg, alt: 'Children picture storybook reading illustration', caption: 'Cosy afternoon storytelling and early phonics circle area.' },
        ],
        team: [
            { name: 'Ms. Meera Kulkarni', role: 'Centre Director', detail: '14 years · Montessori Diploma', bio: 'Guides curriculum warmth and parent partnerships.' },
            { name: 'Ms. Divya Thomas', role: 'Lead Nursery Educator', detail: '8 years · Early Childhood', bio: 'Specialises in joyful storytelling and music-based learning.' },
            { name: 'Ms. Kavya Shetty', role: 'Kindergarten Mentor', detail: '6 years · Phonics & Art', bio: 'Supports creative expression and school readiness.' },
        ],
        testimonials: [
            { name: 'Sample Parent R.', context: 'Nursery Parent', text: 'Our son runs happily into class every morning. The classrooms feel warm, calm, and spotless.' },
            { name: 'Sample Parent S.', context: 'Junior KG Parent', text: 'Teachers are genuinely attentive and keep parents updated without overwhelm.' },
            { name: 'Sample Parent A.', context: 'Playgroup Parent', text: 'We loved the wooden toys and gentle transition week.' },
        ],
    },
    'orthopaedic-clinics': {
        categoryName: 'Orthopaedic Clinics',
        categorySlug: 'orthopaedic-clinics',
        previewPath: '/templates/ortho-precision',
        name: 'Kinesis Ortho & Spine Clinic',
        tagline: 'Evidence-based joint care, sports medicine & guided physiotherapy',
        ctaLabel: 'Schedule Consultation',
        servicesNavLabel: 'Specialties',
        teamNavLabel: 'Specialists',
        servicesEyebrow: 'Orthopaedic Specialties',
        servicesTitle: 'Focused Joint, Spine & Rehab Care',
        galleryTitle: 'Clinic & Rehabilitation Spaces',
        teamEyebrow: 'Surgical & Physio Team',
        teamTitle: 'Meet Our Orthopaedic Specialists',
        testimonialsTitle: 'Patient Recovery Notes',
        enquiryTitle: 'Book an Orthopaedic Assessment',
        enquiryIntro: 'Share your joint concern or physiotherapy need and our clinic coordinator will schedule a visit.',
        phone: { display: '+91 98485 33445', tel: '+919848533445' },
        whatsapp: '919848533445',
        email: 'care@kinesisortho.example',
        address: '72 Chaitanyapuri X Roads, Near Metro Station, Dilsukhnagar, Hyderabad 500060',
        hours: [
            { days: 'Monday to Saturday', time: '9:00 AM – 7:00 PM' },
            { days: 'Sunday', time: 'Emergency & scheduled rehab' },
        ],
        theme: {
            primary: '#164e87',
            primaryDark: '#0e345c',
            primaryLight: '#e8f1fb',
            surface: '#f3f7fc',
            text: '#0f172a',
            muted: '#475569',
        },
        hero: {
            eyebrow: 'JOINT CARE & SPORTS REHABILITATION',
            title: 'Move without pain, recover with structured care.',
            subtitle: 'From knee and shoulder assessments to post-injury physiotherapy, our team pairs clear diagnostics with tailored mobility plans.',
            badge: 'Same-Week Consults',
            image: orthopaedicImg,
            imageAlt: 'Physiotherapist guiding patient mobility exercise in sunlit orthopaedic clinic',
            stats: [
                { value: '18+', label: 'Years clinical experience' },
                { value: '1:1', label: 'Guided physio sessions' },
                { value: 'Digital', label: 'On-site X-ray review' },
            ],
        },
        about: {
            image: orthoRehabImg,
            imageAlt: 'Strength, stability, and guided physiotherapy equipment',
            title: 'Conservative recovery first, surgical precision when needed',
            paragraphs: [
                'Most joint and back issues improve dramatically with accurate diagnosis, targeted physiotherapy, and ergonomics before surgery is ever considered.',
                'When procedures are required, our orthopaedic surgeons coordinate seamlessly with our in-house rehab physiotherapists.',
            ],
            highlights: [
                'Joint & sports injury diagnostics',
                'Dedicated physiotherapy exercise studio',
                'Clear written rehabilitation milestones',
                'Wheelchair-accessible ground-floor suites',
            ],
        },
        services: [
            { icon: 'shield', title: 'Knee & Hip Care', description: 'Arthritis management, ligament assessments, and joint preservation.' },
            { icon: 'sparkle', title: 'Sports Injury Rehab', description: 'ACL, meniscus, ankle sprain, and rotator cuff recovery programs.' },
            { icon: 'check', title: 'Spine & Posture Clinic', description: 'Non-surgical disc, sciatica, and ergonomic back pain care.' },
            { icon: 'clock', title: 'Guided Physiotherapy', description: 'One-on-one strength, mobility, and post-operative rehabilitation.' },
        ],
        gallery: [
            { title: 'Joint & Mobility Alignment', category: 'Joint Care', image: orthoJointImg, alt: 'Soft 3D joint and cartilage care visual', caption: 'Range-of-motion planning and cartilage preservation milestones.' },
            { title: 'Spine & Posture Care', category: 'Spine Clinic', image: orthoSpineImg, alt: 'Vertebral alignment and posture care graphic', caption: 'Non-surgical disc, posture, and ergonomic back pain rehabilitation.' },
            { title: 'Digital Orthopaedic X-Ray Review', category: 'Diagnostics', image: orthoXrayImg, alt: 'Digital orthopaedic bone scan lightbox', caption: 'Clear on-screen review of bone and ligament scans with every patient.' },
        ],
        team: [
            { name: 'Dr. Vikram Deshmukh', role: 'Senior Orthopaedic Surgeon', detail: 'MS Ortho (sample) · 18 years', bio: 'Specialises in knee preservation and sports ligament reconstruction.' },
            { name: 'Dr. Sneha Menon', role: 'Spine & Rehab Specialist', detail: 'MPT Ortho (sample) · 10 years', bio: 'Leads non-surgical spine and posture rehabilitation programs.' },
            { name: 'Dr. Arjun Verma', role: 'Sports Physiotherapist', detail: 'BPT, MPT (sample) · 8 years', bio: 'Guides safe return-to-sport mobility training.' },
        ],
        testimonials: [
            { name: 'Sample Patient H.', context: 'Knee Rehabilitation', text: 'Structured physio saved me from needing surgery. Every weekly milestone was clearly tracked.' },
            { name: 'Sample Patient P.', context: 'Shoulder Recovery', text: 'Transparent diagnosis and attentive one-on-one rehab sessions.' },
            { name: 'Sample Patient R.', context: 'Back Pain Care', text: 'Clean clinic, punctual timing, and practical ergonomic advice.' },
        ],
    },
    'schools': {
        categoryName: 'Schools',
        categorySlug: 'schools',
        previewPath: '/templates/school-campus',
        name: 'Oakridge Public School',
        tagline: 'Balanced K–12 academics, labs, sports & character development',
        ctaLabel: 'Admissions Enquiry',
        servicesNavLabel: 'Academics',
        teamNavLabel: 'Leadership',
        servicesEyebrow: 'Academic Wings',
        servicesTitle: 'Learning Across Every Stage',
        galleryTitle: 'Campus & Facilities Gallery',
        teamEyebrow: 'Academic Leadership',
        teamTitle: 'Meet Our School Leaders',
        testimonialsTitle: 'Parent & Alumni Voices',
        enquiryTitle: 'Admissions & Campus Visit Enquiry',
        enquiryIntro: 'Connect with our admissions office for grade availability, prospectus details, and campus tour timings.',
        phone: { display: '+91 98486 44556', tel: '+919848644556' },
        whatsapp: '919848644556',
        email: 'admissions@oakridgepublic.example',
        address: '150 New Gaddiannaram Colony, Near Dilsukhnagar, Hyderabad 500060',
        hours: [
            { days: 'Monday to Friday', time: '8:00 AM – 4:00 PM' },
            { days: 'Saturday Office', time: '9:00 AM – 1:00 PM' },
        ],
        theme: {
            primary: '#1e3a5f',
            primaryDark: '#132640',
            primaryLight: '#eaf0f7',
            surface: '#f4f7fb',
            text: '#13243b',
            muted: '#4b5c73',
        },
        hero: {
            eyebrow: 'K-12 CBSE & CAMBRIDGE PATHWAYS',
            title: 'Strong academics, curious classrooms, and balanced growth.',
            subtitle: 'A green, student-centred campus combining foundational academics, modern science labs, athletics, and creative arts.',
            badge: '2026–27 Admissions',
            image: schoolImg,
            imageAlt: 'Oakridge Public School green campus courtyard',
            stats: [
                { value: 'K–12', label: 'All grade stages' },
                { value: '24', label: 'Max class size' },
                { value: '8 Acres', label: 'Green campus' },
            ],
        },
        about: {
            image: oakridgeLibraryImg,
            imageAlt: 'Oakridge library shelves and reference study corner',
            title: 'Education that builds both competence and curiosity',
            paragraphs: [
                'Oakridge Public School pairs structured concept mastery with hands-on science, coding, reading clubs, and outdoor athletics.',
                'Parents stay informed through clear academic calendars, term showcases, and open teacher communication.',
            ],
            highlights: [
                'Dedicated science, robotics & computer labs',
                'Expansive library and reading programs',
                'Football turf, basketball & indoor sports',
                'GPS-tracked school transport routes',
            ],
        },
        services: [
            { icon: 'child', title: 'Foundational (Grades 1–5)', description: 'Literacy, numeracy, discovery science, and expressive arts.' },
            { icon: 'sparkle', title: 'Middle School (Grades 6–8)', description: 'Project-based STEM, languages, debate, and foundational coding.' },
            { icon: 'shield', title: 'Senior Secondary (Grades 9–12)', description: 'Science, Commerce & Humanities streams with career guidance.' },
            { icon: 'smile', title: 'Sports & Co-Curriculars', description: 'Athletics, music, visual arts, and student leadership clubs.' },
        ],
        gallery: [
            { title: 'STEM & Curriculum Studies', category: 'Academics', image: campusStemImg, alt: 'Open academic textbook and STEM atom graphic', caption: 'Concept mastery across sciences, mathematics, and humanities.' },
            { title: 'Chemistry & Biology Discovery Lab', category: 'Science Labs', image: schoolLabImg, alt: 'School science laboratory flasks and test tubes', caption: 'Hands-on experiments supervised safely across middle and high school grades.' },
            { title: 'Athletics & Inter-House Sports', category: 'Sports', image: schoolSportsImg, alt: 'School basketball and championship athletics trophy', caption: 'Daily physical education, team sports, and annual athletic meets.' },
        ],
        team: [
            { name: 'Mrs. Sunita Krishnan', role: 'Principal', detail: 'M.Sc, M.Ed · 22 years', bio: 'Champions student well-being and inquiry-led academic rigor.' },
            { name: 'Mr. Rajesh Nair', role: 'Vice Principal (Academics)', detail: 'M.A, B.Ed · 16 years', bio: 'Oversees curriculum alignment and faculty mentoring.' },
            { name: 'Ms. Farah Ali', role: 'Admissions Counsellor', detail: '11 years · Student Guidance', bio: 'Helps relocating and local families navigate admissions smoothly.' },
        ],
        testimonials: [
            { name: 'Sample Parent V.', context: 'Grade 6 Parent', text: 'Balanced focus on academics and sports without excessive homework pressure.' },
            { name: 'Sample Parent D.', context: 'Grade 3 Parent', text: 'Teachers know every child well and the campus feels safe and welcoming.' },
            { name: 'Sample Alumnus K.', context: 'Class of 2024', text: 'Prepared me thoroughly for university applications and independent study.' },
        ],
    },
    'restaurants': {
        categoryName: 'Restaurants',
        categorySlug: 'restaurants',
        previewPath: '/templates/restaurant-bistro',
        name: 'Saffron & Ember Bistro',
        tagline: 'Wood-fired seasonal dishes, craft beverages & warm dining',
        ctaLabel: 'Reserve a Table',
        servicesNavLabel: 'Menu',
        teamNavLabel: 'Chefs',
        servicesEyebrow: 'Signature Selections',
        servicesTitle: 'From Our Wood-Fired Kitchen',
        galleryTitle: 'Food & Dining Atmosphere',
        teamEyebrow: 'Culinary Team',
        teamTitle: 'Meet Our Chefs',
        testimonialsTitle: 'Guest Reviews',
        enquiryTitle: 'Book a Table or Private Dining',
        enquiryIntro: 'Select your preferred date and party size. Send via WhatsApp for instant table confirmation.',
        phone: { display: '+91 98487 55667', tel: '+919848755667' },
        whatsapp: '919848755667',
        email: 'tables@saffronember.example',
        address: '14 NH 65 Main Road, Near Dilsukhnagar Metro Station, Hyderabad 500060',
        hours: [
            { days: 'Tuesday to Sunday', time: '12:00 PM – 11:30 PM' },
            { days: 'Monday', time: 'Closed for prep' },
        ],
        theme: {
            primary: '#9a3412',
            primaryDark: '#6c220a',
            primaryLight: '#fef0e6',
            surface: '#fdf7f2',
            text: '#23150f',
            muted: '#694f43',
        },
        hero: {
            eyebrow: 'WOOD-FIRED BISTRO & SEASONAL KITCHEN',
            title: 'Bold local flavours cooked over open wood fire.',
            subtitle: 'Handcrafted sourdough flatbreads, slow-roasted plates, vegetarian & gluten-friendly classics, and warm evening hospitality.',
            badge: 'Open Until 11:30 PM',
            image: restaurantImg,
            imageAlt: 'Warm evening dining table with plated dishes at Saffron and Ember',
            stats: [
                { value: '4.8 ★', label: 'Guest rating (sample)' },
                { value: '100%', label: 'Fresh daily ingredients' },
                { value: '60 Seats', label: 'Indoor & patio dining' },
            ],
        },
        about: {
            image: restaurantDiningImg,
            imageAlt: 'Warm evening candlelit bistro dining room with oak tables',
            title: 'Seasonal menus inspired by local markets',
            paragraphs: [
                'Every dish at Saffron & Ember starts with fresh morning produce, house-ground spice blends, and slow wood-fired roasting.',
                'Whether you are joining for a quiet weekday lunch or celebrating with family on Saturday night, our dining room feels effortless and warm.',
            ],
            highlights: [
                'Dedicated vegetarian, vegan & Jain-friendly options',
                'Terrace seating for evening gatherings',
                'Private group dining for up to 18 guests',
                'Valet parking available nightly',
            ],
        },
        services: [
            { icon: 'sparkle', title: 'Wood-Fired Flatbreads', description: '48-hour fermented dough topped with roasted seasonal produce and herb oils.' },
            { icon: 'check', title: 'Charcoal Grill Mains', description: 'Signature spiced skewers, slow-braised plates, and glazed vegetables.' },
            { icon: 'smile', title: 'Artisan Small Plates', description: 'Crispy lotus stem, whipped hummus, and tamarind-glazed bites to share.' },
            { icon: 'clock', title: 'House Desserts & Mocktails', description: 'Warm jaggery tarts, saffron panna cotta, and botanical coolers.' },
        ],
        gallery: [
            { title: 'Charcoal & Wood-Fired Grill', category: 'Signature Dishes', image: saffronGrillImg, alt: 'Wood-fired flame grill hearth illustration', caption: 'Open-flame seasonal dishes prepared fresh over fruitwood embers.' },
            { title: 'Artisan Tarts & Craft Coolers', category: 'Desserts & Drinks', image: restaurantDessertsImg, alt: 'Saffron tart and chilled botanical cooler illustration', caption: 'House-baked warm desserts paired with botanical iced coolers.' },
            { title: 'Evening Bistro Terrace Seating', category: 'Dining Room', image: restaurantPatioImg, alt: 'Warm evening bistro archway and candlelit table', caption: 'Cosy private and semi-open tables for family dinners and celebrations.' },
        ],
        team: [
            { name: 'Chef Kabir Sethi', role: 'Executive Chef', detail: '14 years · Wood-Fire Kitchens', bio: 'Crafts seasonal menus spotlighting regional spices and local farms.' },
            { name: 'Chef Anjali Rao', role: 'Pastry & Bakery Lead', detail: '9 years · Artisan Baking', bio: 'Leads sourdough fermentation and house desserts.' },
            { name: 'Mr. Nikhil Das', role: 'Restaurant Manager', detail: '10 years · Hospitality', bio: 'Ensures warm, attentive table service every night.' },
        ],
        testimonials: [
            { name: 'Sample Diner M.', context: 'Weekend Dinner', text: 'The flatbreads and ambient lighting made it our new favourite spot for family dinners.' },
            { name: 'Sample Diner R.', context: 'Team Lunch', text: 'Great vegetarian choices, attentive staff, and quick table confirmation on WhatsApp.' },
            { name: 'Sample Diner T.', context: 'Anniversary', text: 'Warm service and unforgettable desserts.' },
        ],
    },
    'hotels': {
        categoryName: 'Hotels',
        categorySlug: 'hotels',
        previewPath: '/templates/hotel-horizon',
        name: 'Solara Horizon Resort',
        tagline: 'Boutique city suites, courtyard dining & direct stay bookings',
        ctaLabel: 'Check Stay Availability',
        servicesNavLabel: 'Suites',
        teamNavLabel: 'Hospitality',
        servicesEyebrow: 'Rooms & Amenities',
        servicesTitle: 'Designed for Unhurried Stays',
        galleryTitle: 'Suites, Pool & Property Gallery',
        teamEyebrow: 'Guest Care',
        teamTitle: 'Your Hospitality Hosts',
        testimonialsTitle: 'Guest Memories',
        enquiryTitle: 'Direct Stay & Event Enquiry',
        enquiryIntro: 'Send your check-in dates and room preference for direct commission-free rates.',
        phone: { display: '+91 98488 66778', tel: '+919848866778' },
        whatsapp: '919848866778',
        email: 'stay@solarahorizon.example',
        address: '8 Moosarambagh Main Road, Near Metro Station, Hyderabad 500036',
        hours: [
            { days: 'Check-In', time: '2:00 PM onwards' },
            { days: 'Check-Out', time: '11:00 AM' },
            { days: 'Front Desk', time: '24 Hours' },
        ],
        theme: {
            primary: '#1f4d57',
            primaryDark: '#123138',
            primaryLight: '#e6f2f4',
            surface: '#f4f7f7',
            text: '#132428',
            muted: '#4d6166',
        },
        hero: {
            eyebrow: 'BOUTIQUE RESORT & SERVICED SUITES',
            title: 'Calm architecture, sunlit pools, and effortless stays.',
            subtitle: 'Private veranda suites, lakeside dining, and tranquil gardens crafted for weekend escapes and business retreats.',
            badge: 'Best Direct Rates',
            image: hotelImg,
            imageAlt: 'Solara Horizon Resort twilight infinity pool and pavilion',
            stats: [
                { value: '28', label: 'Boutique suites' },
                { value: '24/7', label: 'Guest concierge' },
                { value: '0%', label: 'Direct booking fee' },
            ],
        },
        about: {
            image: hotelSuiteImg,
            imageAlt: 'Boutique hotel executive king suite with crisp white bedding and warm lamps',
            title: 'Quiet hospitality rooted in local warmth',
            paragraphs: [
                'Solara Horizon blends natural stone architecture with calm water features, spacious balconies, and locally inspired cuisine.',
                'Booking directly through our site guarantees complimentary breakfast and flexible early check-in when available.',
            ],
            highlights: [
                'Heated infinity pool & poolside deck',
                'Complimentary breakfast with direct stays',
                'High-speed Wi-Fi & quiet work desks',
                'Airport pickup arranged on request',
            ],
        },
        services: [
            { icon: 'sparkle', title: 'Garden Veranda Rooms', description: 'Queen beds, private sit-out patios, and rain showers.' },
            { icon: 'smile', title: 'Horizon Pool Suites', description: 'Expansive corner suites overlooking the infinity pool and palms.' },
            { icon: 'check', title: 'All-Day Bistro Dining', description: 'Fresh breakfast spreads, Deccan specialities, and room service.' },
            { icon: 'clock', title: 'Retreat & Event Lawns', description: 'Intimate spaces for offsites, family celebrations, and workshops.' },
        ],
        gallery: [
            { title: '24-Hour Concierge & Check-In Lounge', category: 'Lobby', image: hotelLobbyImg, alt: 'Boutique hotel concierge bell and room keycard', caption: 'Seamless welcome check-in and personalised local city concierge.' },
            { title: 'Sunlit Garden Veranda Rooms', category: 'Suites', image: hotelVerandaImg, alt: 'Sunlit terrace lounge chair and parasol', caption: 'Private sit-out balconies overlooking shaded palms and courtyard greenery.' },
            { title: 'Landscaped Courtyard & Reflection Pond', category: 'Grounds', image: hotelGardenImg, alt: 'Tranquil courtyard reflection pond and stepping stones', caption: 'Calm morning walkways framed by natural stone and tropical foliage.' },
        ],
        team: [
            { name: 'Ms. Nandini Rao', role: 'General Manager', detail: '16 years · Boutique Resorts', bio: 'Oversees guest comfort and seamless stay experiences.' },
            { name: 'Mr. Sameer Shetty', role: 'Guest Relations Lead', detail: '9 years · Concierge', bio: 'Curates local excursions, airport transfers, and celebrations.' },
            { name: 'Chef Devika Menon', role: 'Culinary Director', detail: '12 years · Deccan & Contemporary Cuisine', bio: 'Creates fresh breakfast and evening dining menus.' },
        ],
        testimonials: [
            { name: 'Sample Guest L.', context: 'Weekend Stay', text: 'The twilight pool and quiet rooms made it the most relaxing weekend we have had all year.' },
            { name: 'Sample Guest K.', context: 'Family Retreat', text: 'Direct WhatsApp booking was effortless and the breakfast spread was wonderful.' },
            { name: 'Sample Guest B.', context: 'Business Trip', text: 'Fast Wi-Fi, calm workspace, and warm staff.' },
        ],
    },
    'hospitals': {
        categoryName: 'Hospitals',
        categorySlug: 'hospitals',
        previewPath: '/templates/hospital-carehub',
        name: 'Veritas Multi-Specialty Hospital',
        tagline: '24/7 emergency care, diagnostics & multi-specialty OPD',
        ctaLabel: 'Book OPD Visit',
        servicesNavLabel: 'Departments',
        teamNavLabel: 'Doctors',
        servicesEyebrow: 'Medical Departments',
        servicesTitle: 'Comprehensive Care Under One Roof',
        galleryTitle: 'Hospital Facilities & Wards Gallery',
        teamEyebrow: 'Senior Consultants',
        teamTitle: 'Meet Our Medical Specialists',
        testimonialsTitle: 'Patient & Family Feedback',
        enquiryTitle: 'OPD Appointment & Health Check Enquiry',
        enquiryIntro: 'For emergencies, please call our 24/7 helpline immediately. For scheduled OPD visits, submit below.',
        phone: { display: '+91 98489 77889', tel: '+919848977889' },
        whatsapp: '919848977889',
        email: 'opd@veritascare.example',
        address: '220 Kothapet X Roads, Near Chaitanyapuri Metro, Hyderabad 500035',
        hours: [
            { days: 'Emergency & Trauma', time: 'Open 24 Hours' },
            { days: 'OPD Consultations', time: '8:30 AM – 8:00 PM' },
        ],
        theme: {
            primary: '#0f5e6e',
            primaryDark: '#093f4a',
            primaryLight: '#e6f4f7',
            surface: '#f2f8fa',
            text: '#0e2830',
            muted: '#49636b',
        },
        hero: {
            eyebrow: '24/7 MULTI-SPECIALTY & DIAGNOSTIC HOSPITAL',
            title: 'Dependable hospital care when your family needs it most.',
            subtitle: 'Round-the-clock emergency response, experienced specialists across core departments, and clear, transparent patient guidance.',
            badge: '24/7 Emergency Ready',
            image: hospitalImg,
            imageAlt: 'Modern sunlit hospital atrium and reception lobby',
            stats: [
                { value: '24/7', label: 'Emergency & pharmacy' },
                { value: '12+', label: 'Medical departments' },
                { value: 'In-House', label: 'Lab & imaging' },
            ],
        },
        about: {
            image: hospitalCareImg,
            imageAlt: 'Compassionate hospital care and clinical safety emblem',
            title: 'Compassionate medicine backed by modern diagnostics',
            paragraphs: [
                'Veritas Multi-Specialty Hospital brings general medicine, paediatrics, orthopaedics, cardiology, and preventive health check-ups together under one roof.',
                'Our patient desk coordinates lab reports, insurance paperwork, and specialist follow-ups clearly.',
            ],
            highlights: [
                '24/7 ambulance & emergency triage',
                'In-house pathology, X-ray & ultrasound',
                'Cashless insurance helpdesk',
                'Clean, well-ventilated patient rooms',
            ],
        },
        services: [
            { icon: 'shield', title: '24/7 Emergency & Trauma', description: 'Rapid-response triage, stabilisation, and ambulance support.' },
            { icon: 'check', title: 'General Medicine', description: 'Preventive check-ups, fever clinics, and chronic care management.' },
            { icon: 'child', title: 'Paediatrics & Child Care', description: 'Immunisations, growth tracking, and gentle child consultations.' },
            { icon: 'sparkle', title: 'Diagnostics & Health Packages', description: 'Fast blood panels, ECG, X-ray, and annual health checks.' },
        ],
        gallery: [
            { title: '24/7 Emergency & Trauma Triage', category: 'Emergency', image: hospitalEmergencyImg, alt: '24/7 emergency medical shield and response visual', caption: 'Rapid-response emergency stabilisation bay with round-the-clock doctors.' },
            { title: 'MRI & CT Digital Radiology Suite', category: 'Radiology', image: hospitalRadiologyImg, alt: 'Modern MRI and CT diagnostic imaging ring', caption: 'High-clarity diagnostic imaging connected directly with specialist OPD rooms.' },
            { title: 'Private Inpatient & ICU Recovery Wing', category: 'Wards & ICU', image: hospitalWardImg, alt: 'Clean private hospital bed and telemetry monitor', caption: 'Spotless, quiet recovery suites with dedicated 24/7 nursing monitoring.' },
            { title: 'In-House Pathology & Blood Diagnostics', category: 'Laboratory', image: hospitalLabImg, alt: 'Clinical pathology lab rack and sealed vials', caption: 'Same-day accredited pathology panels and preventive health screenings.' },
            { title: 'Paediatrics & Child Wellness OPD', category: 'Paediatrics', image: hospitalPaediatricsImg, alt: 'Gentle stethoscope and child wellness care emblem', caption: 'Immunisations, growth check-ups, and reassuring consultations for children.' },
        ],
        team: [
            { name: 'Dr. Arvind Rao', role: 'Chief of General Medicine', detail: 'MD Medicine (sample) · 20 years', bio: 'Guides acute and chronic adult healthcare with clear explanations.' },
            { name: 'Dr. Kavitha Iyer', role: 'Senior Paediatrician', detail: 'MD Paediatrics (sample) · 14 years', bio: 'Dedicated to newborn and childhood wellness.' },
            { name: 'Dr. Siddharth Bose', role: 'Emergency & Critical Care', detail: 'MBBS, MEM (sample) · 11 years', bio: 'Leads 24/7 emergency stabilisation and patient safety.' },
        ],
        testimonials: [
            { name: 'Sample Family G.', context: 'Emergency Visit', text: 'Quick triage at midnight and calm communication from the doctors throughout.' },
            { name: 'Sample Patient M.', context: 'Health Check-up', text: 'Clean labs, polite nursing staff, and reports delivered the same afternoon.' },
            { name: 'Sample Parent R.', context: 'Paediatrics OPD', text: 'Easy OPD booking and very minimal wait time.' },
        ],
    },
    'colleges': {
        categoryName: 'Colleges',
        categorySlug: 'colleges',
        previewPath: '/templates/college-institute',
        name: 'Crestview Institute of Technology & Management',
        tagline: 'Undergraduate & postgraduate degrees backed by industry labs',
        ctaLabel: 'Admissions Enquiry',
        servicesNavLabel: 'Programs',
        teamNavLabel: 'Faculty',
        servicesEyebrow: 'Degree Programs',
        servicesTitle: 'Explore Our Academic Schools',
        galleryTitle: 'Campus, Library & Labs Gallery',
        teamEyebrow: 'Academic Council',
        teamTitle: 'Meet Our Deans & Faculty',
        testimonialsTitle: 'Student & Placement Stories',
        enquiryTitle: 'Request Prospectus & Admissions Info',
        enquiryIntro: 'Select a degree stream to receive brochure details, scholarship dates, and campus visit slots.',
        phone: { display: '+91 98491 88990', tel: '+919849188990' },
        whatsapp: '919849188990',
        email: 'admissions@crestview.example',
        address: '45 Malakpet–Dilsukhnagar Main Road, Moosarambagh, Hyderabad 500036',
        hours: [
            { days: 'Monday to Friday', time: '9:00 AM – 5:30 PM' },
            { days: 'Saturday Campus Desk', time: '9:30 AM – 2:00 PM' },
        ],
        theme: {
            primary: '#263259',
            primaryDark: '#17203b',
            primaryLight: '#edf0f7',
            surface: '#f4f6fa',
            text: '#17203b',
            muted: '#4d5875',
        },
        hero: {
            eyebrow: 'AUTONOMOUS DEGREE & POSTGRADUATE CAMPUS',
            title: 'Career-ready education built on strong fundamentals.',
            subtitle: 'Accredited engineering, computer science, and business degrees with hands-on labs, industry internships, and dedicated placement mentorship.',
            badge: '2026 Applications Open',
            image: collegeImg,
            imageAlt: 'Crestview Institute academic colonnade building',
            stats: [
                { value: '18+', label: 'Degree programs' },
                { value: '92%', label: 'Placement track (sample)' },
                { value: '40+', label: 'Research & coding labs' },
            ],
        },
        about: {
            image: collegeGradImg,
            imageAlt: 'University graduation cap and degree scroll',
            title: 'Learning beyond textbooks through live projects',
            paragraphs: [
                'Crestview pairs experienced professors with industry practitioners so every student graduates with real portfolio projects and internship experience.',
                'Our campus includes a 24-hour digital library, innovation incubators, hostels, and vibrant student clubs.',
            ],
            highlights: [
                'UGC-aligned curriculum & industry electives',
                'Merit & need-based scholarship tracks',
                'Dedicated placement & interview training cell',
                'On-campus hostels & sports complex',
            ],
        },
        services: [
            { icon: 'scan', title: 'B.Tech Computer Science & AI', description: 'Software engineering, cloud systems, and applied machine learning.' },
            { icon: 'check', title: 'BBA & Management', description: 'Finance, marketing analytics, operations, and startup foundations.' },
            { icon: 'sparkle', title: 'B.Sc Data & Design', description: 'Statistics, visual communication, and UX product engineering.' },
            { icon: 'shield', title: 'MBA & Postgraduate', description: 'Leadership case studies, consulting capstones, and placements.' },
        ],
        gallery: [
            { title: 'AI & Computer Science Workstation Lab', category: 'CS & AI Labs', image: collegeCodingLabImg, alt: 'High-performance computer science workstation monitor', caption: 'Cloud systems, full-stack engineering, and applied machine learning labs.' },
            { title: 'Engineering & Robotics Innovation Studio', category: 'Engineering', image: collegeRoboticsImg, alt: 'Articulated robotics arm engineering visual', caption: 'Hands-on mechatronics, IoT prototyping, and industry capstone workshops.' },
            { title: 'Seminar Hall & Placement Auditorium', category: 'Placements', image: collegeAuditoriumImg, alt: 'University seminar stage screen and podium', caption: 'Guest industry lectures, symposiums, and campus recruitment drives.' },
            { title: 'Campus Quadrangle & Student Amphitheatre', category: 'Campus Life', image: collegeQuadImg, alt: 'Sunlit college campus arches and green lawns', caption: 'Vibrant student clubs, cultural fests, and shaded outdoor study lawns.' },
        ],
        team: [
            { name: 'Prof. R. Subramanian', role: 'Dean of Engineering', detail: 'Ph.D · 24 years teaching', bio: 'Leads curriculum modernisation and industry lab partnerships.' },
            { name: 'Dr. Anita Kulkarni', role: 'Head of Management', detail: 'Ph.D · 17 years', bio: 'Mentors MBA cohorts and entrepreneurship clubs.' },
            { name: 'Mr. Karthik Rao', role: 'Placement Director', detail: '13 years · Industry Relations', bio: 'Coordinates campus recruitment drives and internships.' },
        ],
        testimonials: [
            { name: 'Sample Student P.', context: 'B.Tech Final Year', text: 'The capstone labs and mock interviews helped me secure an internship in semester 6.' },
            { name: 'Sample Parent N.', context: 'MBA Parent', text: 'Structured campus, approachable faculty, and transparent fee schedule.' },
            { name: 'Sample Graduate A.', context: 'Class of 2025', text: 'Strong peer community and helpful career guidance cell.' },
        ],
    },

    // ======================== DISTINCT SECOND DESIGNS PER CATEGORY ========================
    'kindergarten-oakwood': {
        categoryName: 'Kindergartens',
        categorySlug: 'kindergartens',
        previewPath: '/templates/kindergarten-montessori',
        layoutVariant: 'split-editorial',
        name: 'Oakwood Nature Nursery',
        tagline: 'Calm Montessori woodland preschool & outdoor discovery for ages 2 to 6',
        ctaLabel: 'Schedule Open House',
        servicesNavLabel: 'Stages',
        teamNavLabel: 'Guides',
        servicesEyebrow: 'Natural Montessori',
        servicesTitle: 'Child-Led Discovery Stages',
        galleryTitle: 'Woodland Classrooms & Garden Corners',
        teamEyebrow: 'AMI Educators',
        teamTitle: 'Meet Our Montessori Guides',
        testimonialsTitle: 'Voices From Oakwood Families',
        enquiryTitle: 'Book a Calm Morning Visit',
        enquiryIntro: 'Walk our shaded botanical garden, meet our AMI guides, and learn about gentle preschool onboarding.',
        phone: { display: '+91 98486 33445', tel: '+919848633445' },
        whatsapp: '919848633445',
        email: 'hello@oakwoodnursery.example',
        address: 'Road No. 4, Saroornagar Lake View, Dilsukhnagar, Hyderabad 500035',
        hours: [
            { days: 'Monday to Friday', time: '8:45 AM – 3:00 PM' },
            { days: 'Saturday Nature Walk', time: '10:00 AM – 12:30 PM' },
        ],
        theme: {
            primary: '#3f6a4e',
            primaryDark: '#264431',
            primaryLight: '#eaf3ec',
            surface: '#fbf8f2',
            text: '#1f3326',
            muted: '#53685a',
        },
        hero: {
            eyebrow: 'MONTESSORI & FOREST PRESCHOOL',
            title: 'Gentle mornings rooted in curiosity and nature.',
            subtitle: 'Handcrafted wooden shelves, unhurried outdoor play, and mindful Montessori guidance designed for peaceful early growth.',
            badge: 'Spring Intake',
            image: oakwoodBotanicalImg,
            imageAlt: 'Botanical Montessori garden patio illustration',
            stats: [
                { value: '1:6', label: 'Guide-to-child ratio' },
                { value: '60%', label: 'Outdoor garden time' },
                { value: 'Organic', label: 'Fresh kitchen snacks' },
            ],
        },
        about: {
            image: oakwoodShelfImg,
            imageAlt: 'Natural Montessori wooden classroom shelves',
            title: 'An unhurried sanctuary crafted around child independence',
            paragraphs: [
                'At Oakwood Nature Nursery, classrooms mirror a calm home rather than a noisy arcade—soft linen tones, natural timber furniture, and botanical sunlight.',
                'Children explore botany, water play, practical life skills, and storytelling at their own unhurried pace.',
            ],
            highlights: [
                'AMI-trained Montessori lead guides',
                'Pesticide-free sensory herb & mud garden',
                'Bilingual storytelling & quiet rest alcove',
                'Weekly reflective notes for families',
            ],
        },
        services: [
            { icon: 'child', title: 'Acorn Toddlers (2–3 yrs)', description: 'Calm sensory trays, songs, outdoor sand play, and secure bonding.' },
            { icon: 'sparkle', title: 'Sapling Nursery (3–4 yrs)', description: 'Practical life pouring, botanical care, rhythm, and early language.' },
            { icon: 'smile', title: 'Willow Primary (4–6 yrs)', description: 'Sandpaper letters, golden bead math, nature journaling, and teamwork.' },
        ],
        gallery: [
            { title: 'Botanical Courtyard Garden', category: 'Outdoors', image: oakwoodBotanicalImg, alt: 'Botanical Montessori garden', caption: 'Shaded morning nature walks, herb tending, and calm outdoor exploration.' },
            { title: 'Watercolour & Clay Atelier', category: 'Atelier', image: oakwoodClayImg, alt: 'Clay moulding and sensory craft table', caption: 'Expressive terracotta sculpting and natural pigment painting.' },
            { title: 'Seedling & Herb Planter Boxes', category: 'Botany', image: oakwoodHerbImg, alt: 'Raised timber preschool herb planter', caption: 'Children grow mint, basil, and marigolds from seed each term.' },
        ],
        team: [
            { name: 'Ms. Nandini Rao', role: 'Head Montessori Guide', detail: '16 years · AMI Primary Diploma', bio: 'Mentors calm classroom environments and parent workshops.' },
            { name: 'Ms. Farah Siddiqui', role: 'Atelier & Nature Educator', detail: '9 years · Early Arts', bio: 'Leads outdoor botanical gardening and clay studio mornings.' },
            { name: 'Ms. Shruthi Nair', role: 'Toddler Community Lead', detail: '7 years · Infant-Toddler AMI', bio: 'Specialises in gentle transitions for first-time preschoolers.' },
        ],
        testimonials: [
            { name: 'Sample Parent L.', context: 'Willow Primary Parent', text: 'The calmest preschool environment we visited in Hyderabad—no plastic clutter, just joyful learning.' },
            { name: 'Sample Parent K.', context: 'Sapling Parent', text: 'Our daughter brings home tiny herbs she planted and speaks so gently.' },
            { name: 'Sample Parent V.', context: 'Acorn Parent', text: 'Teachers truly respect each child’s pace.' },
        ],
    },

    'ortho-stridewell': {
        categoryName: 'Orthopaedic Clinics',
        categorySlug: 'orthopaedic-clinics',
        previewPath: '/templates/ortho-sports',
        layoutVariant: 'dark-luxury',
        name: 'StrideWell Sports & Rehab',
        tagline: 'Athletic injury recovery, biomechanics & orthopaedic physiotherapy',
        ctaLabel: 'Book Movement Screen',
        servicesNavLabel: 'Programs',
        teamNavLabel: 'Specialists',
        servicesEyebrow: 'Performance Recovery',
        servicesTitle: 'Targeted Sports & Rehab Pathways',
        galleryTitle: 'Biomechanics & Recovery Studio',
        teamEyebrow: 'Sports Physio Team',
        teamTitle: 'Meet Your Recovery Coaches',
        testimonialsTitle: 'Athlete & Runner Comebacks',
        enquiryTitle: 'Start Your Return-to-Sport Plan',
        enquiryIntro: 'Schedule a 45-minute biomechanical assessment, ACL rehab consultation, or chronic pain recovery session.',
        phone: { display: '+91 98495 44556', tel: '+919849544556' },
        whatsapp: '919849544556',
        email: 'recover@stridewell.example',
        address: 'Gachibowli Financial District, Near ORR Exit 1, Hyderabad 500032',
        hours: [
            { days: 'Monday to Saturday', time: '6:30 AM – 8:30 PM' },
            { days: 'Sunday Runners Clinic', time: '7:30 AM – 12:30 PM' },
        ],
        theme: {
            primary: '#0284c7',
            primaryDark: '#075985',
            primaryLight: '#0c4a6e',
            surface: '#090d14',
            text: '#e2e8f0',
            muted: '#94a3b8',
        },
        hero: {
            eyebrow: 'SPORTS MEDICINE & BIOMECHANICS',
            title: 'Move sharper. Return stronger than before.',
            subtitle: 'High-precision sports physiotherapy, post-ACL strength progression, and running gait analysis built for active lives.',
            badge: 'Same-Day Assessment',
            image: orthoSportsImg,
            imageAlt: 'Modern sports physiotherapy studio with timber floor and rehab gear',
            stats: [
                { value: '45 min', label: '1-on-1 movement screen' },
                { value: '8-stage', label: 'Return-to-sport protocol' },
                { value: '6:30 AM', label: 'Early athlete hours' },
            ],
        },
        about: {
            image: stridewellGaitImg,
            imageAlt: 'Athletic gait biomechanics wave analysis graphic',
            title: 'Bridge the gap between clinic discharge and peak sport',
            paragraphs: [
                'StrideWell combines orthopaedic sports physicians and strength-trained physiotherapists under one roof so rehab never stops halfway.',
                'Every session tracks objective force-plate balance, range of motion, and load tolerance week over week.',
            ],
            highlights: [
                'ACL, meniscus & rotator cuff progressive loading',
                'Runner gait & footwear biomechanics testing',
                'Desk-athlete neck, posture & lower-back relief',
                'Transparent weekly recovery milestones',
            ],
        },
        services: [
            { icon: 'scan', title: 'ACL & Ligament Rehab', description: 'Criteria-based strength milestones from surgery to field agility.' },
            { icon: 'shield', title: 'Running Gait Lab', description: 'Slow-motion stride analysis for shin splints and knee pain.' },
            { icon: 'check', title: 'Shoulder & Spine Mobility', description: 'Manual therapy paired with targeted scapular & core stability.' },
            { icon: 'sparkle', title: 'Post-Fracture Conditioning', description: 'Safe joint loading to rebuild full everyday and athletic confidence.' },
        ],
        gallery: [
            { title: 'Main Strength & Turf Studio', category: 'Rehab Floor', image: orthoSportsImg, alt: 'Sports physiotherapy recovery floor', caption: 'Dedicated functional turf, kettlebells, and mobility rigs.' },
            { title: 'Running Gait Telemetry Lab', category: 'Biomechanics', image: stridewellGaitImg, alt: 'Sports stride biomechanics chart', caption: 'Load symmetry and cadence checkpoints for runners and field athletes.' },
            { title: 'Progressive ACL Strength Steps', category: 'Recovery', image: stridewellAclImg, alt: 'Progressive strength progression steps', caption: 'Clear stage-by-stage clearance targets before returning to competition.' },
        ],
        team: [
            { name: 'Dr. Vikram Deshmukh', role: 'Sports Orthopaedic Lead', detail: 'MS Ortho · Arthroscopy Fellowship', bio: 'Guides non-surgical and post-ligament return-to-sport timelines.' },
            { name: 'Ananya Menon, MPT', role: 'Senior Sports Physiotherapist', detail: '11 years · Marathon & Track Rehab', bio: 'Specialises in running biomechanics and Achilles recovery.' },
            { name: 'Karthik Varma, CSCS', role: 'Strength & Mobility Specialist', detail: '9 years · Athletic Conditioning', bio: 'Builds progressive return-to-court agility and load plans.' },
        ],
        testimonials: [
            { name: 'Sample Runner D.', context: 'Half-Marathon Athlete', text: 'Fixed my recurring IT-band pain in 4 focused weeks with clear home drills.' },
            { name: 'Sample Patient P.', context: 'ACL Reconstruction Rehab', text: 'Tracking strength percentages each month gave me real confidence on the court again.' },
            { name: 'Sample Patient S.', context: 'Shoulder Impingement', text: 'Calm evening slots and zero rushed 10-minute appointments.' },
        ],
    },

    'school-horizon': {
        categoryName: 'Schools',
        categorySlug: 'schools',
        previewPath: '/templates/school-horizon',
        layoutVariant: 'swiss-clinical',
        name: 'Horizon Global STEM Academy',
        tagline: 'Structured K–12 inquiry curriculum with robotics, coding & Olympiad labs',
        ctaLabel: 'Apply for 2026–27',
        servicesNavLabel: 'Curriculum',
        teamNavLabel: 'Faculty',
        servicesEyebrow: '02 / Academic Tracks',
        servicesTitle: 'Structured STEM & Humanities Pathways',
        galleryTitle: 'Campus Labs, Classrooms & Sports',
        teamEyebrow: '03 / Academic Board',
        teamTitle: 'Department Chairs & Mentors',
        testimonialsTitle: 'Parent & Alumni Perspectives',
        enquiryTitle: 'Book Admissions Counselling',
        enquiryIntro: 'Meet our academic coordinator, review grade-wise curriculum sheets, and tour our robotics and science wings.',
        phone: { display: '+91 98482 55667', tel: '+919848255667' },
        whatsapp: '919848255667',
        email: 'admissions@horizonstem.example',
        address: 'Tarnaka Main Road, Near Habsiguda Metro, Hyderabad 500007',
        hours: [
            { days: 'Monday to Friday', time: '8:00 AM – 3:45 PM' },
            { days: 'Saturday Admissions', time: '9:00 AM – 1:30 PM' },
        ],
        theme: {
            primary: '#3730a3',
            primaryDark: '#1e1b4b',
            primaryLight: '#eef2ff',
            surface: '#fafafa',
            text: '#111827',
            muted: '#4b5563',
        },
        hero: {
            eyebrow: 'K–12 STEM & CAMBRIDGE TRACK',
            title: 'Structured thinking for a changing world.',
            subtitle: 'Small-cohort classrooms combining foundational mathematics, maker robotics labs, clear writing, and balanced athletics.',
            badge: '2026–27 Admissions',
            image: schoolClassroomImg,
            imageAlt: 'Bright collaborative K-12 STEM school classroom library',
            stats: [
                { value: '24 max', label: 'Students per section' },
                { value: '6 labs', label: 'Physics, Robotics & AI' },
                { value: 'CBSE + IB', label: 'Structured readiness' },
            ],
        },
        about: {
            image: horizonRoboticsImg,
            imageAlt: 'Horizon school robotics and automation makerspace',
            title: 'Clarity-first learning without rote pressure',
            paragraphs: [
                'Horizon Global STEM Academy structures each week around conceptual mastery blocks, hands-on experimentation, and unhurried reading seminars.',
                'Parents receive bi-weekly concept mastery summaries rather than surprise end-of-term marks.',
            ],
            highlights: [
                'Dedicated robotics & 3D prototyping makerspace',
                'Daily 45-minute reading & seminar period',
                'Olympiad & foundation coaching inside school hours',
                'GPS-tracked school buses across East Hyderabad',
            ],
        },
        services: [
            { icon: 'book', title: 'Primary Inquiry (Grades 1–5)', description: 'Conceptual arithmetic, bilingual reading fluency, and nature projects.' },
            { icon: 'scan', title: 'Middle STEM Core (Grades 6–8)', description: 'Weekly lab experiments, Python logic, debate, and civic humanities.' },
            { icon: 'shield', title: 'Senior Secondary (Grades 9–12)', description: 'Board & competitive STEM depth paired with career mentorship.' },
        ],
        gallery: [
            { title: 'Collaborative Study Library', category: 'Classrooms', image: schoolClassroomImg, alt: 'Sunlit modern school library classroom', caption: 'Flexible seminar seating, curated reference shelves, and project tables.' },
            { title: 'Robotics & Automation Wing', category: 'STEM Labs', image: horizonRoboticsImg, alt: 'STEM robotics engineering graphic', caption: 'Dedicated makerspace benches, sensor kits, and Olympiad mentoring.' },
            { title: 'Software & Logic Studio', category: 'Coding', image: horizonCodingImg, alt: 'Coding terminal learning studio', caption: 'Structured Python, web fundamentals, and algorithmic problem-solving blocks.' },
            { title: 'All-Weather Athletics Oval', category: 'Sports', image: horizonTrackImg, alt: 'Outdoor oval athletics track', caption: 'Structured sprint lanes, team courts, and afternoon fitness clubs.' },
        ],
        team: [
            { name: 'Dr. Kavitha Subbarao', role: 'Academic Dean', detail: 'Ph.D Education · 20 years', bio: 'Architects concept-mastery lesson plans across Grades 1–12.' },
            { name: 'Mr. Arvind Menon', role: 'Head of STEM & Robotics', detail: 'M.Tech · 14 years', bio: 'Mentors student science fair and national robotics teams.' },
            { name: 'Ms. Priya Deshpande', role: 'Middle School Coordinator', detail: 'MA English · 11 years', bio: 'Leads writing seminars and pastoral student advising.' },
        ],
        testimonials: [
            { name: 'Sample Parent G.', context: 'Grade 7 Parent', text: 'Noticeably calm academic atmosphere—our child loves Friday robotics lab blocks.' },
            { name: 'Sample Parent R.', context: 'Grade 10 Parent', text: 'Transparent communication from faculty and zero need for outside tuitions.' },
            { name: 'Sample Student T.', context: 'Class of 2025', text: 'The small class size meant every teacher knew how we thought.' },
        ],
    },

    'restaurant-verdant': {
        categoryName: 'Restaurants',
        categorySlug: 'restaurants',
        previewPath: '/templates/restaurant-verdant',
        layoutVariant: 'split-editorial',
        name: 'Verdant Bakery & Kitchen',
        tagline: 'Sourdough tartines, seasonal brunch bowls & specialty pour-over coffee',
        ctaLabel: 'Book Sunday Brunch',
        servicesNavLabel: 'Menu',
        teamNavLabel: 'Bakers',
        servicesEyebrow: 'Baked Fresh Daily',
        servicesTitle: 'Seasonal Brunch & Bakery Selection',
        galleryTitle: 'Bakery Counter, Conservatory & Plates',
        teamEyebrow: 'Artisan Kitchen',
        teamTitle: 'Meet Our Bakers & Roasters',
        testimonialsTitle: 'Regulars & Food Notes',
        enquiryTitle: 'Reserve Conservatory Table',
        enquiryIntro: 'Book weekend brunch tables, order celebration sourdough loaves, or host an intimate afternoon tea.',
        phone: { display: '+91 98483 77889', tel: '+919848377889' },
        whatsapp: '919848377889',
        email: 'hello@verdantkitchen.example',
        address: 'Jubilee Hills Road No. 36, Near Peddamma Temple, Hyderabad 500033',
        hours: [
            { days: 'Tuesday to Friday', time: '8:00 AM – 10:00 PM' },
            { days: 'Weekends', time: '7:30 AM – 11:00 PM' },
        ],
        theme: {
            primary: '#4d7c0f',
            primaryDark: '#365314',
            primaryLight: '#eef7e2',
            surface: '#fbf8f2',
            text: '#1f2918',
            muted: '#55634a',
        },
        hero: {
            eyebrow: 'ARTISAN SOURDOUGH & BOTANICAL CAFE',
            title: 'Slow-fermented mornings and sunlit plates.',
            subtitle: '36-hour naturally leavened bread, farm-sourced seasonal greens, wood-roasted flatbreads, and single-estate Chikmagalur pour-overs.',
            badge: 'Fresh Batch 8 AM',
            image: restaurantFlatbreadsImg,
            imageAlt: 'Artisan wood-fired flatbreads and fresh herbs on rustic table',
            stats: [
                { value: '36 hrs', label: 'Wild sourdough ferment' },
                { value: '45 seats', label: 'Garden conservatory' },
                { value: 'Single Estate', label: 'Roasted coffee daily' },
            ],
        },
        about: {
            image: verdantConservatoryImg,
            imageAlt: 'Verdant botanical cafe conservatory interior illustration',
            title: 'Crafted from scratch every morning from honest ingredients',
            paragraphs: [
                'Our ovens start before dawn so every croissant, focaccia, and country loaf hits the counter warm as the doors open at 8 AM.',
                'Our kitchen partners directly with Telangana organic farms for microgreens, heirloom tomatoes, and cold-pressed oils.',
            ],
            highlights: [
                'Zero artificial dough improvers or preservatives',
                'Dedicated vegan & gluten-conscious brunch bowls',
                'Bright indoor plant conservatory with calm Wi-Fi',
                'Weekend bake-shop takeaway counter',
            ],
        },
        services: [
            { icon: 'utensils', title: 'Sourdough Tartines & Toast', description: 'Whipped ricotta, charred figs, poached eggs & wild mushroom specials.' },
            { icon: 'sparkle', title: 'Wood-Fired Flatbreads', description: 'Blistered sourdough crusts topped with basil pesto and burrata.' },
            { icon: 'smile', title: 'Vienna & Pastry Counter', description: 'Brown-butter croissants, cardamom knots, and citrus olive-oil cakes.' },
            { icon: 'check', title: 'Pour-Over & Matcha Bar', description: 'Hand-brewed single-origin filters, iced cascara, and herbal infusions.' },
        ],
        gallery: [
            { title: 'Table Spread & Flatbreads', category: 'Kitchen', image: restaurantFlatbreadsImg, alt: 'Wood-fired flatbreads and dips', caption: 'Crisp blistered sourdough flatbreads shared straight from the oven.' },
            { title: 'Sunlit Plant Conservatory', category: 'Dining', image: verdantConservatoryImg, alt: 'Botanical cafe dining room illustration', caption: 'Warm morning daylight surrounded by indoor figs and oak seating.' },
            { title: 'Vienna Croissant & Pastry Tray', category: 'Bakery', image: verdantPastryImg, alt: 'Golden laminated pastry loaf', caption: 'Fresh laminated pastries and citrus olive-oil cakes baked twice daily.' },
            { title: 'Single-Estate Pour-Over Bar', category: 'Coffee', image: verdantPouroverImg, alt: 'Hand-brewed coffee glass carafe', caption: 'Calibrated V60 filter pours and cold-steeped estate harvests.' },
        ],
        team: [
            { name: 'Chef Rhea Fernandes', role: 'Head Baker & Founder', detail: '11 years · Parisian Boulangerie Training', bio: 'Oversees our wild levain mother culture and seasonal pastry menu.' },
            { name: 'Siddharth Rao', role: 'Head Coffee Roaster', detail: 'Q-Grader Certified · 8 years', bio: 'Curates Indian single-estate harvests and seasonal cold brews.' },
            { name: 'Chef Tarun Mehta', role: 'Brunch Kitchen Lead', detail: '10 years · Farm-to-Table Cooking', bio: 'Crafts vibrant botanical bowls and flatbread specials.' },
        ],
        testimonials: [
            { name: 'Sample Guest N.', context: 'Sunday Brunch Regular', text: 'The blistered fig sourdough flatbread and quiet conservatory light make it our favourite weekend ritual.' },
            { name: 'Sample Guest M.', context: 'Coffee Enthusiast', text: 'Properly balanced V60 pour-over and crisp laminated croissants every single time.' },
            { name: 'Sample Guest K.', context: 'Private Brunch Group', text: 'Attentive staff arranged a calm 10-person garden table effortlessly.' },
        ],
    },

    'hotel-deccan': {
        categoryName: 'Hotels',
        categorySlug: 'hotels',
        previewPath: '/templates/hotel-deccan',
        layoutVariant: 'dark-luxury',
        name: 'Deccan Heritage Courtyard',
        tagline: 'Twilight sandstone suites, reflection pool & private courtyard dining',
        ctaLabel: 'Reserve Courtyard Suite',
        servicesNavLabel: 'Suites',
        teamNavLabel: 'Hosts',
        servicesEyebrow: 'Private Sanctuary',
        servicesTitle: 'Suites & Nocturnal Experiences',
        galleryTitle: 'Arches, Courtyard Pool & Suites',
        teamEyebrow: 'Butler Concierge',
        teamTitle: 'Meet Your Hospitality Hosts',
        testimonialsTitle: 'Distinguished Guest Notes',
        enquiryTitle: 'Plan a Heritage Stay',
        enquiryIntro: 'Share your travel dates for private courtyard suites, airport chauffeur transfer, or intimate family celebrations.',
        phone: { display: '+91 98485 99001', tel: '+919848599001' },
        whatsapp: '919848599001',
        email: 'concierge@deccanmanor.example',
        address: 'Banjara Hills Road No. 12, Near KBR Park, Hyderabad 500034',
        hours: [
            { days: '24/7 Butler Desk', time: 'Check-in 2:00 PM' },
            { days: 'Courtyard Dining', time: '7:00 PM – 11:30 PM' },
        ],
        theme: {
            primary: '#b47b39',
            primaryDark: '#7c4e1d',
            primaryLight: '#292014',
            surface: '#090d14',
            text: '#f5efe6',
            muted: '#a8a29e',
        },
        hero: {
            eyebrow: 'HERITAGE COURTYARD MANOR',
            title: 'An architectural pause under the stars.',
            subtitle: 'Hand-carved Deccan sandstone arches, tranquil reflection pools, and twenty private suites tucked quietly behind Banjara Hills greenery.',
            badge: '20 Private Suites',
            image: hotelHeritageImg,
            imageAlt: 'Heritage boutique hotel sandstone courtyard and reflection pool at dusk',
            stats: [
                { value: '20', label: 'Private courtyard suites' },
                { value: '12 min', label: 'To HITEC & Charminar' },
                { value: '24/7', label: 'Dedicated butler desk' },
            ],
        },
        about: {
            image: deccanSuiteImg,
            imageAlt: 'Deccan Manor dark teak and brass heritage suite',
            title: 'Quiet craftsmanship inspired by old Deccan hospitality',
            paragraphs: [
                'Built around a serene central water courtyard, every suite pairs hand-loomed textiles and limestone floors with whisper-quiet modern comfort.',
                'Dine beneath brass lanterns overlooking the reflection pool with curated Nizami and modern tasting menus.',
            ],
            highlights: [
                'Private veranda or reflection-pool terrace suites',
                'Evening lantern-lit courtyard tasting dinners',
                'Guided heritage walks & private chauffeur transfers',
                'Sound-insulated sanctuary moments from KBR Park',
            ],
        },
        services: [
            { icon: 'building', title: 'Veranda Courtyard Suites', description: 'King suites opening directly onto colonnaded stone verandas.' },
            { icon: 'sparkle', title: 'Manor Royal Residences', description: 'Two-room heritage suites with private plunge terrace.' },
            { icon: 'utensils', title: 'Lantern Pool Dining', description: 'Tasting menus curated from regional Deccan culinary archives.' },
            { icon: 'shield', title: 'Bespoke City Concierge', description: 'Private gallery visits, airport meet-and-greet, and spa rituals.' },
        ],
        gallery: [
            { title: 'Twilight Sandstone Courtyard', category: 'Architecture', image: hotelHeritageImg, alt: 'Heritage courtyard reflection pool', caption: 'Hand-carved sandstone arches illuminated cleanly every dusk.' },
            { title: 'Manor King Suite', category: 'Suites', image: deccanSuiteImg, alt: 'Boutique dark heritage suite bedroom', caption: 'Teak woodwork, high ceilings, and artisan cotton bedding.' },
            { title: 'Brass Lantern Veranda', category: 'Courtyard', image: deccanLanternImg, alt: 'Heritage stone arch and brass lantern', caption: 'Serene dusk lanterns reflected along quiet colonnade walkways.' },
            { title: 'Private Courtyard Tasting Table', category: 'Dining', image: deccanDiningImg, alt: 'Nocturnal private dining table setting', caption: 'Candlelit seasonal Nizami and modern tasting dinners.' },
        ],
        team: [
            { name: 'Vikramaditya Rao', role: 'General Manager', detail: '21 years · Heritage Hospitality', bio: 'Curates discreet, unhurried stays for diplomats and leisure travellers.' },
            { name: 'Zoya Begum', role: 'Head of Guest Curation', detail: '12 years · Cultural Concierge', bio: 'Designs private Charminar heritage mornings and gallery tours.' },
            { name: 'Chef Irfan Qureshi', role: 'Executive Culinary Director', detail: '18 years · Royal Deccan Kitchen', bio: 'Presents slow-cooked courtyard dinners every evening.' },
        ],
        testimonials: [
            { name: 'Sample Guest S.', context: 'Diplomatic Stay · Mumbai', text: 'Stepping inside the twilight sandstone courtyard feels worlds away from city traffic.' },
            { name: 'Sample Guest A.', context: 'Anniversary Suite', text: 'Lantern dinner beside the reflection pool was unforgettable.' },
            { name: 'Sample Guest C.', context: 'Design Traveller · Bengaluru', text: 'Every room detail felt authentic and deeply restful.' },
        ],
    },

    'hospital-aurora': {
        categoryName: 'Hospitals',
        categorySlug: 'hospitals',
        previewPath: '/templates/hospital-aurora',
        layoutVariant: 'split-editorial',
        name: 'Aurora Heart & Mother Care',
        tagline: 'Gentle maternity suites, cardiac wellness & calm family-centred hospital care',
        ctaLabel: 'Book Specialist Consult',
        servicesNavLabel: 'Centres',
        teamNavLabel: 'Specialists',
        servicesEyebrow: 'Compassionate Centres',
        servicesTitle: 'Focused Heart & Family Wellness',
        galleryTitle: 'Atrium, Birthing Suites & Diagnostics',
        teamEyebrow: 'Lead Consultants',
        teamTitle: 'Meet Our Senior Consultants',
        testimonialsTitle: 'Family Stories & Trust',
        enquiryTitle: 'Plan Your Visit Calmly',
        enquiryIntro: 'Book maternity suite tours, preventive cardiac screenings, or senior consultant OPD appointments without waiting in queues.',
        phone: { display: '+91 98487 66778', tel: '+919848766778' },
        whatsapp: '919848766778',
        email: 'care@aurorawellness.example',
        address: 'Sardar Patel Road, Near Prakash Nagar Metro, Begumpet, Hyderabad 500016',
        hours: [
            { days: '24/7 Labour & Cardiac Emergency', time: 'Always Open' },
            { days: 'Specialist Outpatient', time: '8:30 AM – 8:00 PM' },
        ],
        theme: {
            primary: '#be123c',
            primaryDark: '#881337',
            primaryLight: '#ffe4e6',
            surface: '#fbf8f2',
            text: '#29151c',
            muted: '#6b4f58',
        },
        hero: {
            eyebrow: 'MOTHER, CHILD & CARDIAC WELLNESS',
            title: 'Hospital care that feels calm from the moment you arrive.',
            subtitle: 'Daylit oak-panelled healing lounges, dedicated NICU & maternity suites, and senior preventive cardiologists focused on reassuring family care.',
            badge: '24/7 Maternity & Cardiac',
            image: hospitalWellnessImg,
            imageAlt: 'Sunlit modern hospital wellness atrium with warm timber and greenery',
            stats: [
                { value: 'Level III', label: 'Neonatal ICU support' },
                { value: 'Private', label: 'Family recovery suites' },
                { value: '24/7', label: 'Senior consultant cover' },
            ],
        },
        about: {
            image: auroraMaternityImg,
            imageAlt: 'Aurora private family maternity suite emblem',
            title: 'Designed to reduce hospital anxiety for mothers and families',
            paragraphs: [
                'Aurora replaces cold fluorescent corridors with sunlit healing lounges, quiet private suites, and transparent care coordinators.',
                'Every expectant parent and cardiac patient receives a single point of contact from screening through follow-up.',
            ],
            highlights: [
                'Warm family-stay maternity & birthing rooms',
                'Non-invasive preventive echo & cardiac stress lab',
                'Dedicated paediatric immunisation & growth clinic',
                'Direct metro connectivity at Prakash Nagar',
            ],
        },
        services: [
            { icon: 'heart', title: 'Maternity & Birthing Suites', description: 'Private natural-light birthing suites with 24/7 obstetric care.' },
            { icon: 'shield', title: 'Preventive Cardiology', description: '3D echo, lipid risk profiling, and lifestyle heart clinics.' },
            { icon: 'smile', title: 'Paediatrics & NICU', description: 'Child-friendly growth checkups and Level III newborn support.' },
            { icon: 'scan', title: 'Women’s Wellness Checkups', description: 'Unhurried annual preventive screening panels.' },
        ],
        gallery: [
            { title: 'Sunlit Healing Atrium', category: 'Hospital Atrium', image: hospitalWellnessImg, alt: 'Sunlit wellness hospital lobby', caption: 'Natural daylight and calm timber lounges built to ease anxiety.' },
            { title: 'Preventive Cardiac Rhythm Lab', category: 'Cardiology', image: auroraEchoImg, alt: 'Cardiac ECG rhythm screening graphic', caption: 'Same-day non-invasive echo and preventive heart health profiling.' },
            { title: 'Private Birthing & Family Lounge', category: 'Maternity', image: auroraBabyImg, alt: 'Calm mother and newborn suite lounge', caption: 'Unhurried family recovery rooms with natural daylight.' },
        ],
        team: [
            { name: 'Dr. Lakshmi Narayanan', role: 'Director of Obstetrics', detail: 'MD OBG · 20 years', bio: 'Champions calm, evidence-based natural & high-risk maternity care.' },
            { name: 'Dr. Sandeep Chaturvedi', role: 'Senior Preventive Cardiologist', detail: 'DM Cardiology · 16 years', bio: 'Leads preventive heart screening and women’s cardiac health.' },
            { name: 'Dr. Revathi Krishnan', role: 'Lead Neonatologist', detail: 'MD Paediatrics · 13 years', bio: 'Heads family-integrated NICU support and newborn clinics.' },
        ],
        testimonials: [
            { name: 'Sample Family K.', context: 'Maternity Care', text: 'The sunlit suite and calm nursing team made our baby’s arrival feel warm and deeply supported.' },
            { name: 'Sample Patient V.', context: 'Preventive Heart Check', text: 'Zero hospital rush—dr. Sandeep explained every echo slide clearly.' },
            { name: 'Sample Parent P.', context: 'Paediatrics Wing', text: 'Our toddler wasn’t scared at all thanks to the bright family lounge.' },
        ],
    },

    'college-deccan-arts': {
        categoryName: 'Colleges',
        categorySlug: 'colleges',
        previewPath: '/templates/college-design',
        layoutVariant: 'swiss-clinical',
        name: 'Deccan School of Design & Media',
        tagline: 'B.Des architecture, UX product design & visual communication studios',
        ctaLabel: 'Submit Portfolio Enquiry',
        servicesNavLabel: 'Studios',
        teamNavLabel: 'Mentors',
        servicesEyebrow: '02 / Degree Studios',
        servicesTitle: 'Studio-Based Undergraduate & Master Tracks',
        galleryTitle: 'Design Studios, Archive Library & Reviews',
        teamEyebrow: '03 / Studio Critics',
        teamTitle: 'Practicing Architects & Design Faculty',
        testimonialsTitle: 'Studio Alumni & Jury Notes',
        enquiryTitle: 'Book Portfolio Review & Campus Visit',
        enquiryIntro: 'Connect with our admissions studio for B.Des entrance dates, portfolio feedback sessions, and scholarship eligibility.',
        phone: { display: '+91 98492 11223', tel: '+919849211223' },
        whatsapp: '919849211223',
        email: 'studios@deccandesign.example',
        address: 'HITEC Arts District, Near Durgam Cheruvu Metro, Madhapur, Hyderabad 500081',
        hours: [
            { days: 'Monday to Friday', time: '9:30 AM – 6:30 PM' },
            { days: 'Saturday Open Critique', time: '10:00 AM – 3:00 PM' },
        ],
        theme: {
            primary: '#9a3412',
            primaryDark: '#431407',
            primaryLight: '#ffedd5',
            surface: '#fafafa',
            text: '#111827',
            muted: '#57534e',
        },
        hero: {
            eyebrow: 'B.DES · M.DES · ARCHITECTURE',
            title: 'Design education shaped in working studios.',
            subtitle: 'Critique-driven undergraduate degrees in digital product design, spatial architecture, typography, and film craft in Hyderabad.',
            badge: 'Studio Portfolio Intake',
            image: collegeLibraryImg,
            imageAlt: 'Deccan School design research library and studio archive',
            stats: [
                { value: '1:10', label: 'Studio critic ratio' },
                { value: '100%', label: 'Portfolio-first grading' },
                { value: '14 labs', label: 'Print, wood & UX labs' },
            ],
        },
        about: {
            image: deccanDesignStudioImg,
            imageAlt: 'Deccan design and spatial geometry studio workspace',
            title: 'Learn by building, critiquing, and exhibiting real work',
            paragraphs: [
                'Instead of rote exams, every semester culminates in open jury critiques attended by working product directors, architects, and typographers.',
                'Located steps from HITEC City studios, students collaborate directly with design teams throughout years 3 and 4.',
            ],
            highlights: [
                'Printmaking, ceramics, laser-cutting & UX usability labs',
                'Curated 8,000-volume international design & art archive',
                'Mandatory 6-month paid studio apprenticeship',
                'Annual Madhapur Open Design Exhibition',
            ],
        },
        services: [
            { icon: 'sparkle', title: 'B.Des Digital Product & UX', description: 'Interaction systems, user research, prototyping, and visual interfaces.' },
            { icon: 'building', title: 'B.Arch Spatial Design', description: 'Sustainable materials, timber craft, climate urbanism, and CAD studios.' },
            { icon: 'book', title: 'Communication & Typography', description: 'Editorial systems, motion graphics, brand identity, and print craft.' },
        ],
        gallery: [
            { title: 'Design Material & Book Archive', category: 'Library', image: collegeLibraryImg, alt: 'University design library', caption: 'Rare monographs, tactile paper libraries, and sunlit drafting tables.' },
            { title: 'Exhibition & Pin-Up Gallery', category: 'Studios', image: deccanArchExhibitionImg, alt: 'Design exhibition panels wall', caption: 'Open-air pin-up walls for end-of-term design jury critiques.' },
            { title: 'Indic & Editorial Typography Lab', category: 'Print & Type', image: deccanTypographyImg, alt: 'Typography studio specimen sheet', caption: 'Letterpress, editorial grids, and digital variable-font labs.' },
        ],
        team: [
            { name: 'Prof. Maya Deshmukh', role: 'Dean of Architecture & Form', detail: 'M.Arch · 19 years practice', bio: 'Guides sustainable Deccan stone & timber studio electives.' },
            { name: 'Arjun Subramanian', role: 'Chair of Digital Product UX', detail: '14 years · Product Design Lead', bio: 'Mentors interaction design cohorts and design-system studios.' },
            { name: 'Meenakshi Iyer', role: 'Head of Print & Typography', detail: 'MFA · 12 years', bio: 'Directs bilingual Indic-Latin typography and publication labs.' },
        ],
        testimonials: [
            { name: 'Sample Graduate R.', context: 'B.Des Product 2025', text: 'Critiques from working designers pushed my portfolio far beyond typical college projects.' },
            { name: 'Sample Parent S.', context: 'Architecture Parent', text: 'Thoughtful mentorship and an inspiring exhibition culture.' },
            { name: 'Sample Jury Mentor', context: 'Visiting Creative Director', text: 'Students here understand both craft fundamentals and modern digital workflows.' },
        ],
    },
}

export default departmentConfigs
