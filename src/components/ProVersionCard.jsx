import crystalImg from '../assets/crystal.png'
import './ProVersionCard.css'

export default function ProVersionCard() {
    return (
        <div className="pro-card">
            <div className="pro-card-header">
                <span className="pro-card-title">Pro Version</span>
                <button className="pro-close">✕</button>
            </div>

            {/* Crystal image area */}
            <div className="pro-crystal-area">
                <div className="pro-gradient-blur" />
                <img src={crystalImg} alt="Crystal" className="pro-crystal-img" />
            </div>

            {/* Advantages section */}
            <div className="pro-advantages">
                <div className="pro-advantages-header">
                    <h2>Advantages</h2>
                    <div className="pro-dot" />
                </div>
                <p className="pro-subtitle">Your earnings with the pro version</p>
                <div className="pro-badge">
                    <svg width="8" height="11" viewBox="0 0 8 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M2.83761 5.85023L3.27513 4.42518L2.12509 3.50014H3.55014L4.00016 2.10008L4.45018 3.50014H5.87524L4.71269 4.42518L5.15021 5.85023L4.00016 4.9627L2.83761 5.85023V5.85023M1.00004 10.5004V6.63777C0.683361 6.28775 0.437518 5.88774 0.262511 5.43772C0.0875035 4.9877 0 4.50851 0 4.00016C0 2.88345 0.387516 1.93758 1.16255 1.16255C1.93758 0.387516 2.88345 0 4.00016 0C5.11687 0 6.06274 0.387516 6.83777 1.16255C7.6128 1.93758 8.00032 2.88345 8.00032 4.00016C8.00032 4.50851 7.91282 4.9877 7.73781 5.43772C7.5628 5.88774 7.31696 6.28775 7.00028 6.63777V10.5004L4.00016 9.50038L1.00004 10.5004V10.5004M4.00016 7.00028C4.83353 7.00028 5.54189 6.7086 6.12525 6.12525C6.7086 5.54189 7.00028 4.83353 7.00028 4.00016C7.00028 3.16679 6.7086 2.45843 6.12525 1.87508C5.54189 1.29172 4.83353 1.00004 4.00016 1.00004C3.16679 1.00004 2.45843 1.29172 1.87508 1.87508C1.29172 2.45843 1.00004 3.16679 1.00004 4.00016C1.00004 4.83353 1.29172 5.54189 1.87508 6.12525C2.45843 6.7086 3.16679 7.00028 4.00016 7.00028V7.00028" fill="#577500" />
                    </svg>
                    15 Days
                </div>

                <div className="pro-chart-area">
                    <svg width="100%" height="90" viewBox="0 0 280 90" preserveAspectRatio="none">
                        <defs>
                            <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#4C6700" stopOpacity="0.1" />
                                <stop offset="100%" stopColor="#4C6700" stopOpacity="0" />
                            </linearGradient>
                        </defs>
                        <path d="M0,70 C30,70 40,30 70,45 C100,60 120,20 160,35 C200,50 220,65 260,40 L260,90 L0,90 Z" fill="url(#chartGrad)" />
                        <path d="M0,70 C30,70 40,30 70,45 C100,60 120,20 160,35 C200,50 220,65 260,40" stroke="#4C6700" strokeWidth="2.5" fill="none" strokeLinecap="round" />
                    </svg>
                </div>

                <button className="pro-learn-btn">Learn more</button>
                <p className="pro-fine-print">Join the elite of the crypto world with Pro Version</p>
            </div>
        </div>
    )
}
