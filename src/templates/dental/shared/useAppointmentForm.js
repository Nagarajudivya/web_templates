import { useState } from 'react'

const emptyForm = { name: '', phone: '', service: '', date: '', message: '' }

export function todayDateString() {
    return new Date().toLocaleDateString('en-CA')
}

function validateAppointment(values) {
    const errors = {}
    if (values.name.trim().length < 2) {
        errors.name = 'Please enter your full name.'
    }
    const digits = values.phone.replace(/\D/g, '')
    if (digits.length < 10 || digits.length > 13) {
        errors.phone = 'Please enter a valid 10-digit phone number.'
    }
    if (!values.service) {
        errors.service = 'Please choose a service.'
    }
    if (values.date && values.date < todayDateString()) {
        errors.date = 'Please choose today or a future date.'
    }
    return errors
}

// Shared frontend appointment validation and WhatsApp enquiry builder across dental designs.
export function useAppointmentForm({ clinicName, whatsapp }) {
    const [values, setValues] = useState(emptyForm)
    const [errors, setErrors] = useState({})
    const [submitted, setSubmitted] = useState(null)

    const handleChange = (event) => {
        const { name, value } = event.target
        setValues((current) => ({ ...current, [name]: value }))
        setErrors((current) => ({ ...current, [name]: undefined }))
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const found = validateAppointment(values)
        setErrors(found)

        const firstInvalid = Object.keys(found)[0]
        if (firstInvalid) {
            document.getElementById(`field-${firstInvalid}`)?.focus()
            return
        }

        // Frontend-only demo: prepares a WhatsApp enquiry without a backend database.
        setSubmitted(values)
        setValues(emptyForm)
    }

    const resetSubmitted = () => setSubmitted(null)

    const whatsappLink = submitted
        ? `https://wa.me/${whatsapp}?text=${encodeURIComponent(
              [
                  `Hello ${clinicName}, I would like to book an appointment.`,
                  `Name: ${submitted.name}`,
                  `Phone: ${submitted.phone}`,
                  `Service: ${submitted.service}`,
                  submitted.date ? `Preferred date: ${submitted.date}` : null,
                  submitted.message ? `Message: ${submitted.message}` : null,
              ]
                  .filter(Boolean)
                  .join('\n'),
          )}`
        : ''

    return {
        values,
        errors,
        submitted,
        whatsappLink,
        handleChange,
        handleSubmit,
        resetSubmitted,
    }
}
