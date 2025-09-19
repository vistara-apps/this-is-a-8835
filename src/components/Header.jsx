import React, { useState } from 'react'
import { Menu, X, TrendingUp, BarChart3, Settings, Bell } from 'lucide-react'

const Header = ({ currentView, setCurrentView, subscriptionTier, setSubscriptionTier }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: TrendingUp },
    { id: 'backtest', label: 'Backtest', icon: BarChart3 },
  ]

  const subscriptionTiers = [
    { name: 'Explorer', price: '$15/mo', features: ['Basic signals', 'Limited backtesting'] },
    { name: 'Analyst', price: '$30/mo', features: ['Advanced signals', 'Full backtesting', 'Signal explanations'] },
    { name: 'Pro', price: '$75/mo', features: ['Real-time alerts', 'Custom indicators', 'Priority support'] },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface border-b border-primary/20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-bg" />
              </div>
              <span className="text-xl font-bold hidden sm:block">SignalSphere</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => {
                const Icon = item.icon
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentView(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                      currentView === item.id 
                        ? 'bg-accent text-bg' 
                        : 'text-text hover:bg-primary/20'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </nav>

            {/* Right Side Actions */}
            <div className="flex items-center space-x-4">
              <button className="p-2 text-text hover:bg-primary/20 rounded-md">
                <Bell className="w-5 h-5" />
              </button>
              
              <button 
                onClick={() => setShowSubscriptionModal(true)}
                className="hidden sm:block px-4 py-2 bg-accent text-bg rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
              >
                {subscriptionTier}
              </button>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-text hover:bg-primary/20 rounded-md"
              >
                {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden py-4 border-t border-primary/20">
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCurrentView(item.id)
                        setIsMenuOpen(false)
                      }}
                      className={`w-full flex items-center space-x-2 px-3 py-2 rounded-md transition-colors ${
                        currentView === item.id 
                          ? 'bg-accent text-bg' 
                          : 'text-text hover:bg-primary/20'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
                <button 
                  onClick={() => {
                    setShowSubscriptionModal(true)
                    setIsMenuOpen(false)
                  }}
                  className="w-full px-3 py-2 bg-accent text-bg rounded-md text-sm font-medium hover:bg-accent/90 transition-colors"
                >
                  Subscription: {subscriptionTier}
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Subscription Modal */}
      {showSubscriptionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Choose Your Plan</h2>
              <button 
                onClick={() => setShowSubscriptionModal(false)}
                className="p-1 hover:bg-primary/20 rounded"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              {subscriptionTiers.map((tier) => (
                <div 
                  key={tier.name}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    subscriptionTier === tier.name 
                      ? 'border-accent bg-accent/10' 
                      : 'border-primary/20 hover:border-accent/50'
                  }`}
                  onClick={() => {
                    setSubscriptionTier(tier.name)
                    setShowSubscriptionModal(false)
                  }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold">{tier.name}</h3>
                    <span className="text-accent font-medium">{tier.price}</span>
                  </div>
                  <ul className="text-sm text-text/80 space-y-1">
                    {tier.features.map((feature, index) => (
                      <li key={index}>• {feature}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default Header