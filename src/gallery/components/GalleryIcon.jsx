const paths = {
    grid: 'M4 4h7v7H4z M13 4h7v7h-7z M4 13h7v7H4z M13 13h7v7h-7z',
    tooth: 'M7 3c-2.5 0-4 2-4 4.5 0 2 1 3.5 1.5 5.5.6 2.5.8 8 3 8 1.6 0 1.6-5 4.5-5s2.9 5 4.5 5c2.2 0 2.4-5.5 3-8 .5-2 1.5-3.5 1.5-5.5C21 5 19.5 3 17 3c-1.8 0-3 1-5 1S8.8 3 7 3z',
    child: 'M12 11a4 4 0 100-8 4 4 0 000 8z M5 21c0-3.9 3.1-7 7-7s7 3.1 7 7',
    bone: 'M17 4a2.5 2.5 0 00-3.5 3.5L7.5 13.5A2.5 2.5 0 104 17a2.5 2.5 0 003.5 3.5 2.5 2.5 0 003.5-3.5l6-6A2.5 2.5 0 1020.5 7.5 2.5 2.5 0 0017 4z',
    book: 'M4 5.5A2.5 2.5 0 016.5 3H20v16H6.5A2.5 2.5 0 004 21.5z M4 19h16',
    utensils: 'M6 3v7a3 3 0 003 3v8 M9 3v7 M15 3v18 M15 3c3 0 4 3 4 6h-4',
    building: 'M4 21h16 M6 21V5a2 2 0 012-2h8a2 2 0 012 2v16 M10 7h4 M10 11h4 M10 15h4',
    hospital: 'M3 21h18 M5 21V5a2 2 0 012-2h10a2 2 0 012 2v16 M12 7v6 M9 10h6',
    cap: 'M2 9l10-5 10 5-10 5-10-5z M6 11.5v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5 M22 9v6',
    desktop: 'M3 5h18v11H3z M8 20h8 M12 16v4',
    tablet: 'M5 3h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2z M12 18h.01',
    mobile: 'M7 2h10a2 2 0 012 2v16a2 2 0 01-2 2H7a2 2 0 01-2-2V4a2 2 0 012-2z M12 18h.01',
    arrowRight: 'M5 12h14 M13 6l6 6-6 6',
    arrowLeft: 'M19 12H5 M11 18l-6-6 6-6',
    arrowUpRight: 'M7 17L17 7 M8 7h9v9',
    external: 'M14 4h6v6 M10 14L20 4 M19 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1h5',
    check: 'M5 12.5l4.5 4.5L19 7.5',
    sparkle: 'M12 3l1.6 4.6L18 9l-4.4 1.4L12 15l-1.6-4.6L6 9l4.4-1.4L12 3z M18.5 15l.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2z',
    whatsapp: 'M3 21l1.6-4.7A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4-1L3 21z M9 9c0 3 3 6 6 6l1.2-1.4-2-1-1 .8c-1-.4-2-1.4-2.4-2.4l.8-1-1-2L9 9z',
    phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',
    eye: 'M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z M12 15a3 3 0 100-6 3 3 0 000 6z',
    search: 'M11 19a8 8 0 100-16 8 8 0 000 16z M21 21l-4.35-4.35',
    mail: 'M4 6h16a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V8a2 2 0 012-2z M22 8l-10 6L2 8',
}

export default function GalleryIcon({ name, size = 18 }) {
    return (
        <svg
            viewBox="0 0 24 24"
            width={size}
            height={size}
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d={paths[name] || paths.check} />
        </svg>
    )
}
