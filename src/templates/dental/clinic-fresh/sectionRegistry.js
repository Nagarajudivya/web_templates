import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Services from './components/Services.jsx'
import Gallery from './components/Gallery.jsx'
import Doctors from './components/Doctors.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Testimonials from './components/Testimonials.jsx'
import Appointment from './components/Appointment.jsx'
import Contact from './components/Contact.jsx'

// Maps a section "type" in config.js to the component that draws it.
const sectionRegistry = {
    hero: Hero,
    about: About,
    services: Services,
    gallery: Gallery,
    doctors: Doctors,
    why: WhyChooseUs,
    testimonials: Testimonials,
    appointment: Appointment,
    contact: Contact,
}

export default sectionRegistry