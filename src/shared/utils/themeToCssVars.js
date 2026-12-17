// Turns { primary: '#0b6e78', primaryDark: '#084f57' }
// into  { '--color-primary': '#0b6e78', '--color-primary-dark': '#084f57' }
// so any new colour in a config becomes usable in CSS with no code change.
export function themeToCssVars(theme) {
    return Object.fromEntries(
        Object.entries(theme).map(([key, value]) => {
            const kebab = key.replace(/([A-Z])/g, '-$1').toLowerCase()
            return [`--color-${kebab}`, value]
        }),
    )
}