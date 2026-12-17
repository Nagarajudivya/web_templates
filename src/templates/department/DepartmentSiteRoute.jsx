import { Link, useParams } from 'react-router-dom'
import departmentConfigs from './departmentConfigs.js'
import DepartmentSiteApp from './DepartmentSiteApp.jsx'

export default function DepartmentSiteRoute() {
    const { deptSlug } = useParams()
    const config = departmentConfigs[deptSlug]

    if (!config) {
        return (
            <main style={{ maxWidth: '640px', margin: '4rem auto', padding: '0 1rem', textAlign: 'center' }}>
                <h1>Department template not found</h1>
                <p style={{ color: '#4b5563', marginBottom: '1.5rem' }}>
                    We could not find a website template for this department.
                </p>
                <Link
                    to="/"
                    style={{
                        display: 'inline-block',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '8px',
                        background: '#0b6e78',
                        color: '#ffffff',
                        fontWeight: 600,
                        textDecoration: 'none',
                    }}
                >
                    Back to Home
                </Link>
            </main>
        )
    }

    return <DepartmentSiteApp config={config} />
}
