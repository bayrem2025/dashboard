import './VisaCard.css'

export default function VisaCard() {
    return (
        <div className="visa-card">
            <div className="visa-deco-circle" />
            <div className="visa-top-row">
                <div className="visa-icon-circle">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <circle cx="7" cy="7" r="5" stroke="#000" strokeWidth="1.17" />
                        <circle cx="7" cy="7" r="2" stroke="#000" strokeWidth="1.17" />
                    </svg>
                </div>
                <span className="visa-label">VISA</span>
            </div>
            <div className="visa-amount">$390.00</div>
            <div className="visa-bottom">
                <span className="visa-number">•••• 6802</span>
                <span className="visa-expiry">09 / 28</span>
            </div>
        </div>
    )
}
