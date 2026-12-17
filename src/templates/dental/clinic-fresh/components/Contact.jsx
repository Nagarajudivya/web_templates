import Icon from './Icon.jsx'
import SectionHeading from './SectionHeading.jsx'
import styles from '../styles/sections.module.css'

export default function Contact({ section, clinic }) {
    return (
        <section id={section.id} className={styles.section} aria-labelledby={`${section.id}-title`}>
            <div className={styles.container}>
                <SectionHeading section={section} />

                <div className={styles.contactLayout}>
                    <div className={styles.contactCard}>
                        <ul className={styles.infoList}>
                            <li>
                                <Icon name="pin" size={22} />
                                <span>
                                    {clinic.address}{' '}
                                    <a
                                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(clinic.address)}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{ marginLeft: '0.35rem', fontSize: '0.88em', textDecoration: 'underline' }}
                                    >
                                        View on Google Maps
                                    </a>
                                </span>
                            </li>
                            <li>
                                <Icon name="phone" size={22} />
                                <a href={`tel:${clinic.phone.tel}`}>{clinic.phone.display}</a>
                            </li>
                            <li>
                                <Icon name="whatsapp" size={22} />
                                <a href={`https://wa.me/${clinic.whatsapp}`} target="_blank" rel="noopener noreferrer">
                                    WhatsApp us
                                </a>
                            </li>
                            <li>
                                <Icon name="mail" size={22} />
                                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                            </li>
                        </ul>

                        <div className={styles.hoursBox}>
                            <h3 className={styles.cardTitle}>Opening hours</h3>
                            <dl className={styles.hours}>
                                {clinic.hours.map((row) => (
                                    <div key={row.days}>
                                        <dt>{row.days}</dt>
                                        <dd>{row.time}</dd>
                                    </div>
                                ))}
                            </dl>
                        </div>
                    </div>

                    {clinic.contact?.image && (
                        <div className={styles.contactVisualCard}>
                            <img
                                src={clinic.contact.image}
                                alt={clinic.contact.imageAlt || clinic.name}
                                className={styles.contactVisualImg}
                                loading="lazy"
                            />
                            <div className={styles.contactVisualCaption}>
                                <strong>{clinic.name}</strong>
                                <span>{clinic.address}</span>
                            </div>
                        </div>
                    )}
                </div>

                {clinic.mapEmbedUrl && (
                    <iframe
                        className={styles.map}
                        title={`Map showing the location of ${clinic.name}`}
                        src={clinic.mapEmbedUrl}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    />
                )}
            </div>
        </section>
    )
}
