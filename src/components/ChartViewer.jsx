import React, { useState, useEffect } from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { generateMockPriceData } from '../utils/mockData'
import { Activity } from 'lucide-react'

const ChartViewer = ({ pair }) => {
  const [priceData, setPriceData] = useState([])
  const [timeframe, setTimeframe] = useState('1h')
  const [isLoading, setIsLoading] = useState(true)

  const timeframes = [
    { value: '15m', label: '15m' },
    { value: '1h', label: '1h' },
    { value: '4h', label: '4h' },
    { value: '1d', label: '1d' },
  ]

  useEffect(() => {
    setIsLoading(true)
    // Simulate API call delay
    setTimeout(() => {
      const data = generateMockPriceData(pair, timeframe)
      setPriceData(data)
      setIsLoading(false)
    }, 500)
  }, [pair, timeframe])

  const currentPrice = priceData[priceData.length - 1]?.price || 0
  const previousPrice = priceData[priceData.length - 2]?.price || 0
  const priceChange = currentPrice - previousPrice
  const priceChangePercent = previousPrice ? ((priceChange / previousPrice) * 100).toFixed(2) : 0
  const isPositive = priceChange >= 0

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border border-primary/20 rounded-md p-3 shadow-lg">
          <p className="text-sm text-text/60">{`Time: ${label}`}</p>
          <p className="text-sm">
            <span className="text-accent">Price: </span>
            <span className="font-medium">${payload[0].value.toLocaleString()}</span>
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <div className="chart-container p-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 space-y-2 sm:space-y-0">
        <div>
          <h2 className="text-xl font-semibold">{pair}</h2>
          <div className="flex items-center space-x-2 mt-1">
            <span className="text-2xl font-bold">
              ${currentPrice.toLocaleString()}
            </span>
            <span className={`text-sm px-2 py-1 rounded ${
              isPositive ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'
            }`}>
              {isPositive ? '+' : ''}{priceChangePercent}%
            </span>
          </div>
        </div>
        
        <div className="flex space-x-2">
          {timeframes.map((tf) => (
            <button
              key={tf.value}
              onClick={() => setTimeframe(tf.value)}
              className={`px-3 py-1 rounded text-sm transition-colors ${
                timeframe === tf.value
                  ? 'bg-accent text-bg'
                  : 'bg-primary/20 text-text hover:bg-primary/30'
              }`}
            >
              {tf.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-64 sm:h-80">
        {isLoading ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center">
              <Activity className="w-8 h-8 text-accent mx-auto mb-2 animate-pulse" />
              <p className="text-text/60">Loading chart data...</p>
            </div>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(210 35% 25%)" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(210 10% 60%)"
                fontSize={12}
                tick={{ fill: 'hsl(210 10% 60%)' }}
              />
              <YAxis 
                stroke="hsl(210 10% 60%)"
                fontSize={12}
                tick={{ fill: 'hsl(210 10% 60%)' }}
                domain={['dataMin - 100', 'dataMax + 100']}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="hsl(160 70% 50%)" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: 'hsl(160 70% 50%)' }}
              />
            </LineChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}

export default ChartViewer