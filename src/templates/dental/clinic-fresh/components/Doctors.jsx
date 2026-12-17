import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

// "Dr. Ananya Rao" -> "AR" (skips the "Dr." prefix)
function getInitials(name) {
    return name
        .replace(/^Dr\.?\s+/i, '')
        .split(' ')
        .map((part) => part.charAt(0))
        .slice(0, 2)
        .join('')
}

export default function Doctors({ section, clinic }) {
    return (
        <section id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <ul className={styles.grid}>
                    {clinic.doctors.map((doctor) => (
                        <li key={doctor.name} className={`${styles.card} ${styles.doctorCard}`}>
                            {doctor.photo ? (
                                <div className={styles.avatarPhotoWrap}>
                                    <img
                                        src={doctor.photo}
                                        alt={doctor.name}
                                        className={styles.avatarPhoto}
                                    />
                                </div>
                            ) : (
                                <div className={styles.avatar} aria-hidden="true">
                                    {getInitials(doctor.name)}
                                </div>
                            )}
                            <h3 className={styles.cardTitle}>{doctor.name}</h3>
                            <p className={styles.doctorRole}>{doctor.role}</p>
                            <p className={styles.doctorMeta}>
                                {doctor.qualification} · {doctor.experience}
                            </p>
                            <p className={styles.cardText}>{doctor.bio}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    )
}