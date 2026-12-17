const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080').replace(/\/$/, '')

/**
 * Maps frontend template slugs to seeded PostgreSQL template IDs from V2 migration
 * when the user picks one of the initial database-seeded templates.
 */
const SEEDED_TEMPLATE_ID_MAP = {
    'clinic-fresh': 1,
    'dental-premium': 2,
    'dental-family': 3,
    'dental-dark': 4,
    'dental-minimal': 5,
    'dental-futuristic': 6,
    'kindergarten-playful': 7,
    'kindergarten-montessori': 8,
    'ortho-precision': 9,
    'school-campus': 10,
    'restaurant-bistro': 11,
    'hotel-horizon': 12,
    'hospital-carehub': 13,
    'college-institute': 14,
}

export function resolveSeededTemplateId(slug) {
    if (!slug) return null
    return SEEDED_TEMPLATE_ID_MAP[slug] || null
}

/**
 * Submits a website customization enquiry to the Spring Boot REST API:
 * POST /api/customization-requests
 *
 * Returns `{ ok: true, data, message }` when saved by the backend,
 * or `{ ok: false, error, fieldErrors, networkUnavailable }` on validation/connectivity failure.
 */
export async function submitCustomizationEnquiry(formValues) {
    const controller = new AbortController()
    const timeoutId = window.setTimeout(() => controller.abort(), 5000)

    const payload = {
        customerName: formValues.name.trim(),
        email: formValues.email.trim(),
        phoneNumber: formValues.phone.trim(),
        businessName: formValues.businessName.trim(),
        businessCategory: formValues.businessCategory,
        selectedTemplateId: resolveSeededTemplateId(formValues.selectedTemplateSlug),
        requirements: [
            formValues.interestedService ? `Service: ${formValues.interestedService}` : null,
            formValues.selectedTemplateSlug ? `Template: ${formValues.selectedTemplateSlug}` : null,
            formValues.requirements.trim(),
        ]
            .filter(Boolean)
            .join('\n')
            .slice(0, 2000),
        additionalMessage: formValues.additionalMessage.trim() || null,
    }

    try {
        const response = await fetch(`${API_BASE_URL}/api/customization-requests`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                Accept: 'application/json',
            },
            body: JSON.stringify(payload),
            signal: controller.signal,
        })

        let body = null
        try {
            body = await response.json()
        } catch {
            body = null
        }

        if (!response.ok || !body?.success) {
            return {
                ok: false,
                networkUnavailable: false,
                error:
                    body?.message ||
                    `Backend returned status ${response.status}. Enquiry was not saved.`,
                fieldErrors: body?.errors || null,
            }
        }

        return {
            ok: true,
            data: body.data,
            message: body.message || 'Customization request saved.',
        }
    } catch (err) {
        const isAbort = err?.name === 'AbortError'
        return {
            ok: false,
            networkUnavailable: true,
            error: isAbort
                ? 'Backend request timed out (Spring Boot server on port 8080 did not respond).'
                : 'Could not reach the Spring Boot backend at localhost:8080. Enquiry was not saved to the database—you can still send your brief directly on WhatsApp.',
            fieldErrors: null,
        }
    } finally {
        window.clearTimeout(timeoutId)
    }
}
