import Sidebar from './components/Sidebar'
import Header from './components/Header'
import ProVersionCard from './components/ProVersionCard'
import ActivityCard from './components/ActivityCard'
import VirtualCardsCard from './components/VirtualCardsCard'
import VisaCard from './components/VisaCard'
import TotalSpentCard from './components/TotalSpentCard'
import ContractTypeCard from './components/ContractTypeCard'
import './App.css'

export default function App() {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="dashboard-grid">
          {/* Left column */}
          <div className="left-col">
            <ProVersionCard />
          </div>
          {/* Middle + Right */}
          <div className="center-right">
            <div className="top-row">
              <ActivityCard />
              <VirtualCardsCard />
              <VisaCard />
            </div>
            <div className="bottom-row">
              <TotalSpentCard />
              <ContractTypeCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
