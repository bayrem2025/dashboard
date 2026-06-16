import './ActivityCard.css'

const bars = [
    { height: 32, label: 'Mon' },
    { height: 48, label: 'Tue' },
    { height: 80, label: 'Wed' },
    { height: 40, label: 'Thu' },
    { height: 112, label: 'Fri', highlight: true, tooltip: '16.30h' },
    { height: 64, label: 'Sat' },
    { height: 56, label: 'Sun' },
]

export default function ActivityCard() {
    return (
        <div className="card activity-card">
            <div className="card-header">
                <h2 className="card-title">Activity</h2>
                <div className="card-actions">
                    <button className="icon-btn-sm">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 5l2-3h8l2 3" stroke="#D1D5DB" strokeWidth="1.33" />
                            <rect x="2" y="5" width="12" height="8" rx="1" stroke="#D1D5DB" strokeWidth="1.33" />
                        </svg>
                    </button>
                    <button className="icon-btn-sm">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="2" stroke="#D1D5DB" strokeWidth="1.33" />
                            <circle cx="8" cy="8" r="5.5" stroke="#D1D5DB" strokeWidth="1.33" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="activity-stat">
                <p className="stat-label">Worked this week</p>
                <h3 className="stat-value">186h</h3>
            </div>

            <div className="bar-chart">
                {bars.map((bar, i) => (
                    <div key={i} className="bar-col">
                        {bar.highlight && (
                            <div className="bar-tooltip">{bar.tooltip}</div>
                        )}
                        <div
                            className={`bar ${bar.highlight ? 'bar-highlight' : ''}`}
                            style={{ height: bar.height }}
                        />
                        <span className="bar-label">{bar.label}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
