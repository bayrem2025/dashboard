import './VirtualCardsCard.css'

export default function VirtualCardsCard() {
    return (
        <div className="card virtual-card">
            <div className="card-header">
                <h2 className="card-title">Virtual cards</h2>
                <button className="icon-btn-sm">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                        <circle cx="4" cy="6" r="1" fill="#D1D5DB" />
                        <circle cx="4" cy="9" r="1" fill="#D1D5DB" />
                        <circle cx="4" cy="12" r="1" fill="#D1D5DB" />
                        <circle cx="8" cy="6" r="1" fill="#D1D5DB" />
                        <circle cx="8" cy="9" r="1" fill="#D1D5DB" />
                        <circle cx="8" cy="12" r="1" fill="#D1D5DB" />
                    </svg>
                </button>
            </div>

            <div className="activity-stat">
                <p className="stat-label">Total Balance</p>
                <h3 className="stat-value">$6,010.29</h3>
            </div>

            <div className="vc-change">
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M5 2v6M2 5l3-3 3 3" stroke="#D1D5DB" strokeWidth="0.83" strokeLinecap="round" />
                </svg>
                <span className="vc-change-text">+$20.00</span>
            </div>

            <div className="vc-bars">
                <div className="vc-bar-row">
                    <div className="vc-bar-labels">
                        <span className="vc-bar-name">Dollar</span>
                        <span className="vc-bar-pct">72%</span>
                    </div>
                    <div className="vc-progress-bg">
                        <div className="vc-progress-fill" style={{ width: '72%' }} />
                    </div>
                </div>
                <div className="vc-bar-row">
                    <div className="vc-bar-labels">
                        <span className="vc-bar-name">Tether</span>
                        <span className="vc-bar-pct">28%</span>
                    </div>
                    <div className="vc-progress-bg">
                        <div className="vc-progress-fill" style={{ width: '28%' }} />
                    </div>
                </div>
            </div>
        </div>
    )
}
