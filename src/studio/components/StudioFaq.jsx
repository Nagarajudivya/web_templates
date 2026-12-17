import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FAQ_ITEMS } from '../data/studioPortfolioData.js'
import styles from './StudioFaq.module.css'

export default function StudioFaq() {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section id="faq" className={styles.section} aria-labelledby="faq-heading">
            <div className={styles.container}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Frequently Asked Questions</p>
                    <h2 id="faq-heading" className={styles.title}>
                        Answers Before We Start Your Website
                    </h2>
                </div>

                <div className={styles.list}>
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx
                        const panelId = `faq-panel-${idx}`
                        const btnId = `faq-btn-${idx}`

                        return (
                            <div key={item.question} className={styles.item}>
                                <h3 className={styles.questionHeading}>
                                    <button
                                        id={btnId}
                                        type="button"
                                        className={styles.trigger}
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                                    >
                                        <span>{item.question}</span>
                                        <span className={styles.plus} aria-hidden="true">
                                            {isOpen ? '−' : '+'}
                                        </span>
                                    </button>
                                </h3>

                                <AnimatePresence initial={false}>
                                    {isOpen && (
                                        <motion.div
                                            id={panelId}
                                            role="region"
                                            aria-labelledby={btnId}
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.24, ease: 'easeInOut' }}
                                            className={styles.answerWrap}
                                        >
                                            <p className={styles.answer}>{item.answer}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
