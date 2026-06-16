import './Header.css'

export default function Header() {
    return (
        <header className="header">
            <div className="header-top">
                <div className="header-nav-btns">
                    <button className="btn-pill btn-dark">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <rect x="1" y="1" width="5" height="5" rx="1" stroke="#fff" strokeWidth="1.17" />
                            <rect x="8" y="1" width="5" height="5" rx="1" stroke="#fff" strokeWidth="1.17" />
                            <rect x="1" y="8" width="5" height="5" rx="1" stroke="#fff" strokeWidth="1.17" />
                            <rect x="8" y="8" width="5" height="5" rx="1" stroke="#fff" strokeWidth="1.17" />
                        </svg>
                        Dashboard
                    </button>
                    <button className="btn-pill btn-light">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 11V4M7 11V2M12 11V7" stroke="#6B7280" strokeWidth="1.17" strokeLinecap="round" />
                        </svg>
                        <span style={{ color: '#6B7280' }}>Payments</span>
                    </button>
                    <button className="btn-pill btn-light">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M2 2h10" stroke="#6B7280" strokeWidth="1.17" strokeLinecap="round" />
                            <path d="M2 7h10" stroke="#6B7280" strokeWidth="1.17" strokeLinecap="round" />
                            <path d="M2 12h10" stroke="#6B7280" strokeWidth="1.17" strokeLinecap="round" />
                        </svg>
                        <span style={{ color: '#6B7280' }}>Reports</span>
                    </button>
                </div>
                <div className="header-right">
                    <div className="avatar-group">
                        <img className="avatar" src="https://i.pravatar.cc/32?img=1" alt="user" />
                        <img className="avatar" src="https://i.pravatar.cc/32?img=2" alt="user" />
                        <img className="avatar" src="https://i.pravatar.cc/32?img=3" alt="user" />
                        <div className="avatar avatar-count">+6</div>
                    </div>
                    <button className="btn-text-icon">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <line x1="8" y1="3" x2="8" y2="13" stroke="#6B7280" strokeWidth="1.33" strokeLinecap="round" />
                            <line x1="3" y1="8" x2="13" y2="8" stroke="#6B7280" strokeWidth="1.33" strokeLinecap="round" />
                        </svg>
                        Add Manager
                    </button>
                    <div className="header-action-btns">
                        <button className="icon-btn">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <path d="M8 2a5 5 0 015 5c0 2.5-1 4-2 5H5c-1-1-2-2.5-2-5a5 5 0 015-5z" stroke="#000" strokeWidth="1" />
                                <path d="M6.5 13.5a1.5 1.5 0 003 0" stroke="#000" strokeWidth="1" />
                            </svg>
                        </button>
                        <button className="icon-btn">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <rect x="2" y="4" width="12" height="9" rx="1.5" stroke="#000" strokeWidth="1" />
                                <path d="M2 7l6 4 6-4" stroke="#000" strokeWidth="1" />
                            </svg>
                        </button>
                        <img className="avatar" src="https://i.pravatar.cc/32?img=5" alt="me" style={{ width: 32, height: 32, borderRadius: '50%' }} />
                    </div>
                </div>
            </div>

            <div className="header-title-row">
                <div>
                    <div className="breadcrumb">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d="M2 5h6M2 2h6M2 8h6" stroke="#8E8E93" strokeWidth="0.83" strokeLinecap="round" />
                        </svg>
                        <span>HOME PAGE</span>
                        <span className="sep">/</span>
                        <span className="active-crumb">DASHBOARD</span>
                    </div>
                    <h1 className="page-title">Client Dashboard</h1>
                </div>
                <div className="title-actions">
                    <button className="icon-btn-lg">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <circle cx="8" cy="8" r="5" stroke="#000" strokeWidth="1.5" />
                            <path d="M13 13l3 3" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                        </svg>
                    </button>
                    <button className="icon-btn-lg">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                            <path d="M3 6l2-3h8l2 3" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
                            <rect x="2" y="6" width="14" height="9" rx="1.5" stroke="#000" strokeWidth="1.5" />
                            <path d="M7 10l1.5 1.5L11 9" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button className="btn-pill-outline">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <rect x="2" y="2" width="10" height="10" rx="1.5" stroke="#000" strokeWidth="1.17" />
                            <path d="M5 2v10M5 5h4" stroke="#000" strokeWidth="1.17" strokeLinecap="round" />
                        </svg>
                        20–27 Jan, 2025
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                            <path d="M3 4.5l3 3 3-3" stroke="#000" strokeWidth="1" strokeLinecap="round" />
                        </svg>
                    </button>
                    <button className="btn-pill btn-muted">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <line x1="7" y1="2" x2="7" y2="12" stroke="#000" strokeWidth="1.17" strokeLinecap="round" />
                            <line x1="2" y1="7" x2="12" y2="7" stroke="#000" strokeWidth="1.17" strokeLinecap="round" />
                        </svg>
                        Add Widget
                    </button>
                    <button className="btn-pill btn-outline-solid">Create a Report</button>
                </div>
            </div>
        </header>
    )
}
