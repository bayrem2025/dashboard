import './TotalSpentCard.css'

const months = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
// polyline points for the line chart (x,y pairs)
const linePoints = [
    [0, 130], [65, 100], [130, 115], [195, 70], [260, 90], [325, 80], [390, 60]
]

export default function TotalSpentCard() {
    const pointsStr = linePoints.map(p => p.join(',')).join(' ')

    return (
        <div className="card total-spent-card">
            <div className="card-header">
                <h2 className="card-title">Total Spent</h2>
                <div className="card-actions">
                    <button className="icon-btn-sm">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M2 5l2-3h8l2 3" stroke="#D1D5DB" strokeWidth="1.33" />
                            <rect x="2" y="5" width="12" height="8" rx="1" stroke="#D1D5DB" strokeWidth="1.33" />
                        </svg>
                    </button>
                    <button className="icon-btn-sm">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="4" stroke="#D1D5DB" strokeWidth="1.33" />
                        </svg>
                    </button>
                </div>
            </div>

            <div className="ts-body">
                {/* Left stats */}
                <div className="ts-stats">
                    <div>
                        <p className="stat-label">Spent this week</p>
                        <h3 className="stat-value">$820.65</h3>
                    </div>
                    <div className="ts-down">
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" style={{ transform: 'rotate(180deg)' }}>
                            <path d="M5 2v6M2 5l3-3 3 3" stroke="#F87171" strokeWidth="0.83" strokeLinecap="round" />
                        </svg>
                        <span style={{ fontSize: 11, color: '#9CA3AF' }}>-$605.00</span>
                    </div>
                    <div className="ts-divider" />
                    <div className="ts-meta">
                        <p><strong>10 Wallets</strong></p>
                        <p><strong>26 Assets</strong></p>
                    </div>
                </div>

                {/* Line chart */}
                <div className="ts-chart">
                    <svg width="100%" height="176" viewBox="0 0 420 176" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="tsGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#fff" stopOpacity="0.1" />
                                <stop offset="100%" stopColor="#fff" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        {/* Grid line */}
                        <line x1="0" y1="140" x2="420" y2="140" stroke="#F1F1F4" strokeWidth="1.36" />
                        {/* Area fill */}
                        <path d={`M0,130 L65,100 L130,115 L195,70 L260,90 L325,80 L390,60 L390,160 L0,160 Z`}
                            fill="url(#tsGrad)" opacity="0.1" />
                        {/* Line */}
                        <polyline points={pointsStr} stroke="#000" strokeWidth="2.04" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                        {/* Dots */}
                        {linePoints.map(([x, y], i) => (
                            <circle key={i} cx={x} cy={y} r="3" fill="#000" />
                        ))}
                        {/* Highlight vertical at Thu (x=195) */}
                        <line x1="195" y1="70" x2="195" y2="160" stroke="#CBFF4D" strokeWidth="1.36" strokeDasharray="4" />
                    </svg>

                    {/* Tooltip */}
                    <div className="ts-tooltip">680$</div>

                    {/* X-axis labels */}
                    <div className="ts-xlabels">
                        {months.map(m => <span key={m}>{m}</span>)}
                    </div>
                </div>
            </div>
        </div>
    )
}
