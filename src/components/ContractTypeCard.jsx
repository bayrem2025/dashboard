import './ContractTypeCard.css'

export default function ContractTypeCard() {
    return (
        <div className="card contract-card">
            <div className="card-header">
                <h2 className="card-title">Contract Type</h2>
                <button className="icon-btn-sm">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 12L12 2M12 2H6M12 2V8" stroke="#D1D5DB" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                </button>
            </div>

            {/* Circles chart */}
            <div className="contract-circles">
                {/* Main teal circle */}
                <div className="contract-main-circle">
                    <span className="contract-main-pct">86<span className="contract-pct-sign">%</span></span>
                </div>
                {/* Top-right bubble — 10% */}
                <div className="contract-bubble contract-bubble-top">
                    <span className="contract-bubble-pct">10<span className="contract-pct-sign-sm">%</span></span>
                </div>
                {/* Bottom-left bubble — 4% */}
                <div className="contract-bubble contract-bubble-bottom">
                    <span className="contract-bubble-pct">4<span className="contract-pct-sign-sm">%</span></span>
                </div>
            </div>

            {/* Learn more */}
            <button className="contract-learn-btn">
                Learn more
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M3 5h4M5 3l2 2-2 2" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </button>

            <div className="contract-divider" />

            <div className="contract-stats">
                <div className="contract-stat">
                    <span className="contract-stat-val">140</span>
                    <span className="contract-stat-name">Milestone</span>
                </div>
                <div className="contract-stat">
                    <span className="contract-stat-val">48</span>
                    <span className="contract-stat-name">Bonuses</span>
                </div>
                <div className="contract-stat">
                    <span className="contract-stat-val">16</span>
                    <span className="contract-stat-name">Hourly</span>
                </div>
            </div>
        </div>
    )
}
