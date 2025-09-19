import React, { useState, useEffect } from 'react'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import SignalDetails from './components/SignalDetails'
import BacktestView from './components/BacktestView'
import { generateMockSignals, generateMockPriceData } from './utils/mockData'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const [selectedSignal, setSelectedSignal] = useState(null)
  const [signals, setSignals] = useState([])
  const [subscriptionTier, setSubscriptionTier] = useState('Explorer')

  useEffect(() => {
    // Generate initial signals
    const initialSignals = generateMockSignals(10)
    setSignals(initialSignals)

    // Simulate real-time signal generation
    const interval = setInterval(() => {
      const newSignal = generateMockSignals(1)[0]
      setSignals(prev => [newSignal, ...prev.slice(0, 19)]) // Keep last 20 signals
    }, 15000) // Generate new signal every 15 seconds

    return () => clearInterval(interval)
  }, [])

  const handleSignalClick = (signal) => {
    setSelectedSignal(signal)
    setCurrentView('signal-details')
  }

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return (
          <Dashboard 
            signals={signals}
            onSignalClick={handleSignalClick}
            subscriptionTier={subscriptionTier}
          />
        )
      case 'signal-details':
        return (
          <SignalDetails 
            signal={selectedSignal}
            onBack={() => setCurrentView('dashboard')}
          />
        )
      case 'backtest':
        return (
          <BacktestView 
            onBack={() => setCurrentView('dashboard')}
            subscriptionTier={subscriptionTier}
          />
        )
      default:
        return <Dashboard signals={signals} onSignalClick={handleSignalClick} />
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header 
        currentView={currentView}
        setCurrentView={setCurrentView}
        subscriptionTier={subscriptionTier}
        setSubscriptionTier={setSubscriptionTier}
      />
      <main className="pt-16">
        {renderView()}
      </main>
    </div>
  )
}

export default App