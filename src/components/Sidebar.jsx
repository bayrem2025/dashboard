import './Sidebar.css'

const icons = {
    logo: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <rect x="2" y="2" width="20" height="20" rx="4" stroke="#000" strokeWidth="2" />
            <path d="M7 7h10M7 12h10M7 17h10" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
    ),
    home: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M3 9.5L10 3l7 6.5V17a1 1 0 01-1 1H4a1 1 0 01-1-1V9.5z" stroke="#fff" strokeWidth="1.5" />
        </svg>
    ),
    grid: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="3" y="3" width="6" height="6" rx="1" stroke="#9CA3AF" strokeWidth="1.25" />
            <rect x="11" y="3" width="6" height="6" rx="1" stroke="#9CA3AF" strokeWidth="1.25" />
            <rect x="3" y="11" width="6" height="6" rx="1" stroke="#9CA3AF" strokeWidth="1.25" />
            <rect x="11" y="11" width="6" height="6" rx="1" stroke="#9CA3AF" strokeWidth="1.25" />
        </svg>
    ),
    chat: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M4 4h12a1 1 0 011 1v8a1 1 0 01-1 1H6l-3 3V5a1 1 0 011-1z" stroke="#9CA3AF" strokeWidth="1.25" />
        </svg>
    ),
    mail: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <rect x="2" y="4" width="16" height="12" rx="2" stroke="#9CA3AF" strokeWidth="1.25" />
            <path d="M2 7l8 5 8-5" stroke="#9CA3AF" strokeWidth="1.25" />
        </svg>
    ),
    settings: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="3" stroke="#9CA3AF" strokeWidth="1.25" />
            <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="#9CA3AF" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
    ),
    help: (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="7" stroke="#9CA3AF" strokeWidth="1.25" />
            <path d="M10 14v-1M10 7a2 2 0 011 3.73c-.6.35-1 .95-1 1.27" stroke="#9CA3AF" strokeWidth="1.25" strokeLinecap="round" />
        </svg>
    ),
}

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">{icons.logo}</div>
            <nav className="sidebar-nav">
                <div className="sidebar-icon active">{icons.home}</div>
                <div className="sidebar-icon">{icons.grid}</div>
                <div className="sidebar-icon">{icons.chat}</div>
                <div className="sidebar-icon">{icons.mail}</div>
                <div className="sidebar-icon">{icons.settings}</div>
            </nav>
            <div className="sidebar-bottom">{icons.help}</div>
        </aside>
    )
}
