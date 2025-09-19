import React, { useState } from 'react'
import SignalCard from './SignalCard'
import ChartViewer from './ChartViewer'
import { TrendingUp, TrendingDown, Activity, DollarSign } from 'lucide-react'

const Dashboard = ({ signals, onSignalClick, subscriptionTier }) => {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT')
  
  const tradingPairs = ['BTC/USDT', 'ETH/USDT', 'ADA/USDT', 'SOL/USDT', 'DOT/USDT']
  
  // Calculate dashboard stats
  const recentSignals = signals.slice(0, 5)
  const bullishSignals = signals.filter(s => s.signalType === 'buy').length
  const bearishSignals = signals.filter(s => s.signalType === 'sell').length
  const winRate = signals.length > 0 ? Math.round((bullishSignals / signals.length) * 100) : 0

  const stats = [
    {
      label: 'Active Signals',
      value: signals.length,
      icon: Activity,
      color: 'text-accent'
    },
    {
      label: 'Bullish',
      value: bullishSignals,
      icon: TrendingUp,
      color: 'text-success'
    },
    {
      label: 'Bearish',
      value: bearishSignals,
      icon: TrendingDown,
      color: 'text-danger'
    },
    {
      label: 'Win Rate',
      value: `${winRate}%`,
      icon: DollarSign,
      color: 'text-accent'
    }
  ]

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <div key={index} className="signal-card p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text/60">{stat.label}</p>
                  <p className="text-xl font-semibold mt-1">{stat.value}</p>
                </div>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
            </div>
          )
        })}
      </div>

      {/* Trading Pair Selector */}
      <div className="signal-card p-4">
        <h2 className="text-lg font-semibold mb-4">Trading Pairs</h2>
        <div className="flex flex-wrap gap-2">
          {tradingPairs.map((pair) => (
            <button
              key={pair}
              onClick={() => setSelectedPair(pair)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                selectedPair === pair
                  ? 'bg-accent text-bg'
                  : 'bg-primary/20 text-text hover:bg-primary/30'
              }`}
            >
              {pair}
            </button>
          ))}
        </div>
      </div>

      {/* Chart Section */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ChartViewer pair={selectedPair} />
        </div>
        
        {/* Recent Signals */}
        <div className="signal-card p-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Recent Signals</h2>
            <span className="text-sm text-accent">{subscriptionTier}</span>
          </div>
          
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {recentSignals.length > 0 ? (
              recentSignals.map((signal) => (
                <div
                  key={signal.signalId}
                  onClick={() => onSignalClick(signal)}
                  className="p-3 bg-bg rounded-md border border-primary/20 cursor-pointer hover:border-accent/50 transition-colors"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium">{signal.tokenPair}</span>
                    <span className={`text-sm px-2 py-1 rounded ${
                      signal.signalType === 'buy' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-danger/20 text-danger'
                    }`}>
                      {signal.signalType.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-text/80">{signal.pattern}</p>
                  <p className="text-xs text-text/60 mt-1">
                    {new Date(signal.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-text/60 text-center py-8">
                No signals yet. They'll appear here as they're generated.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* All Signals */}
      <div className="signal-card p-4">
        <h2 className="text-lg font-semibold mb-4">All Signals</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {signals.map((signal) => (
            <SignalCard
              key={signal.signalId}
              signal={signal}
              onClick={() => onSignalClick(signal)}
              subscriptionTier={subscriptionTier}
            />
          ))}
        </div>
        
        {signals.length === 0 && (
          <div className="text-center py-12">
            <Activity className="w-12 h-12 text-text/40 mx-auto mb-4" />
            <p className="text-text/60">Waiting for signals to be generated...</p>
            <p className="text-sm text-text/40 mt-2">New signals appear every 15 seconds</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard