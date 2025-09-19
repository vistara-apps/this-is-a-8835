import React, { useState, useEffect } from 'react'
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown, DollarSign, Percent } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { generateBacktestData } from '../utils/mockData'

const BacktestView = ({ onBack, subscriptionTier }) => {
  const [selectedPair, setSelectedPair] = useState('BTC/USDT')
  const [dateRange, setDateRange] = useState('30d')
  const [backtestResults, setBacktestResults] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const tradingPairs = ['BTC/USDT', 'ETH/USDT', 'ADA/USDT', 'SOL/USDT', 'DOT/USDT']
  const dateRanges = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' },
  ]

  const canAccessFullBacktest = subscriptionTier === 'Analyst' || subscriptionTier === 'Pro'

  useEffect(() => {
    runBacktest()
  }, [selectedPair, dateRange])

  const runBacktest = () => {
    setIsLoading(true)
    setTimeout(() => {
      const results = generateBacktestData(selectedPair, dateRange)
      setBacktestResults(results)
      setIsLoading(false)
    }, 1000)
  }

  const BacktestSummary = ({ results }) => {
    const stats = [
      {
        label: 'Total Trades',
        value: results.totalTrades,
        icon: BarChart3,
        color: 'text-accent'
      },
      {
        label: 'Win Rate',
        value: `${results.winRate}%`,
        icon: Percent,
        color: results.winRate >= 60 ? 'text-success' : 'text-danger'
      },
      {
        label: 'Gross Profit',
        value: `$${results.grossProfit.toLocaleString()}`,
        icon: TrendingUp,
        color: 'text-success'
      },
      {
        label: 'Net Profit',
        value: `$${results.netProfit.toLocaleString()}`,
        icon: DollarSign,
        color: results.netProfit >= 0 ? 'text-success' : 'text-danger'
      }
    ]

    return (
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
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
    )
  }

  return (
    <div className="max-w-6xl mx-auto p-4">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-accent hover:text-accent/80 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="signal-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 space-y-4 sm:space-y-0">
          <h1 className="text-2xl font-bold">Backtesting & Performance</h1>
          <span className="text-sm text-accent px-3 py-1 bg-accent/20 rounded">
            {subscriptionTier} Plan
          </span>
        </div>

        {!canAccessFullBacktest && (
          <div className="bg-primary/10 border border-primary/20 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-primary mb-2">Limited Access</h3>
            <p className="text-sm text-text/80">
              You're viewing limited backtesting data. Upgrade to Analyst or Pro plan for full backtesting capabilities and historical performance analysis.
            </p>
          </div>
        )}

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-medium mb-2">Trading Pair</label>
            <select
              value={selectedPair}
              onChange={(e) => setSelectedPair(e.target.value)}
              className="w-full p-2 bg-bg border border-primary/20 rounded-md text-text"
            >
              {tradingPairs.map((pair) => (
                <option key={pair} value={pair}>{pair}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium mb-2">Date Range</label>
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-full p-2 bg-bg border border-primary/20 rounded-md text-text"
              disabled={!canAccessFullBacktest && dateRange !== '30d'}
            >
              {dateRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label} {!canAccessFullBacktest && range.value !== '30d' ? '(Pro)' : ''}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <BarChart3 className="w-12 h-12 text-accent mx-auto mb-4 animate-pulse" />
            <p className="text-text/60">Running backtest analysis...</p>
          </div>
        ) : backtestResults ? (
          <>
            <BacktestSummary results={backtestResults} />
            
            {canAccessFullBacktest && (
              <div className="signal-card p-4">
                <h3 className="text-lg font-semibold mb-4">Monthly Performance</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={backtestResults.monthlyData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 35% 25%)" />
                      <XAxis 
                        dataKey="month" 
                        stroke="hsl(210 10% 60%)"
                        fontSize={12}
                        tick={{ fill: 'hsl(210 10% 60%)' }}
                      />
                      <YAxis 
                        stroke="hsl(210 10% 60%)"
                        fontSize={12}
                        tick={{ fill: 'hsl(210 10% 60%)' }}
                      />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'hsl(210 35% 20%)', 
                          border: '1px solid hsl(210 35% 25%)',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar 
                        dataKey="profit" 
                        fill="hsl(160 70% 50%)"
                        radius={[4, 4, 0, 0]}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}
          </>
        ) : null}
      </div>
    </div>
  )
}

export default BacktestView