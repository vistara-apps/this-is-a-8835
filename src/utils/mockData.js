// Utility functions to generate mock data for the SignalSphere app

const cryptoPairs = ['BTC/USDT', 'ETH/USDT', 'ADA/USDT', 'SOL/USDT', 'DOT/USDT', 'LINK/USDT', 'MATIC/USDT']

const patterns = [
  'Bullish Engulfing',
  'Bearish Engulfing', 
  'Hammer',
  'Doji',
  'Morning Star',
  'Evening Star',
  'Double Bottom',
  'Double Top',
  'Head and Shoulders',
  'Inverse Head and Shoulders',
  'Ascending Triangle',
  'Descending Triangle'
]

const indicators = [
  'MACD Crossover',
  'RSI Oversold',
  'RSI Overbought',
  'Golden Cross',
  'Death Cross',
  'Bollinger Band Squeeze',
  'Volume Breakout',
  'Support Level Break',
  'Resistance Level Break',
  'Moving Average Convergence'
]

const explanations = {
  'buy': [
    'Strong bullish momentum detected with high volume confirmation. Technical indicators suggest upward price movement.',
    'Oversold conditions combined with bullish pattern formation indicate potential reversal to the upside.',
    'Moving average crossover with momentum indicators aligning for bullish continuation pattern.',
    'Support level holding with increased buying pressure and positive volume indicators.',
    'Breakout above key resistance with strong momentum suggesting continued upward movement.'
  ],
  'sell': [
    'Overbought conditions with bearish divergence suggesting potential downward correction.',
    'Resistance level rejection with decreasing volume indicating weakening bullish momentum.',
    'Bearish pattern formation confirmed by multiple technical indicators pointing downward.',
    'Moving average breakdown with negative momentum suggesting continued downward pressure.',
    'Distribution pattern detected with institutional selling pressure increasing.'
  ]
}

// Generate realistic price data for charts
export const generateMockPriceData = (pair, timeframe) => {
  const basePrice = {
    'BTC/USDT': 45000,
    'ETH/USDT': 2800,
    'ADA/USDT': 0.65,
    'SOL/USDT': 110,
    'DOT/USDT': 8.5
  }[pair] || 1000

  const dataPoints = timeframe === '15m' ? 96 : timeframe === '1h' ? 24 : timeframe === '4h' ? 24 : 30
  const data = []
  let currentPrice = basePrice

  for (let i = 0; i < dataPoints; i++) {
    // Generate realistic price movement
    const volatility = 0.02 // 2% volatility
    const randomChange = (Math.random() - 0.5) * 2 * volatility
    currentPrice = currentPrice * (1 + randomChange)
    
    // Add some trend
    if (i > dataPoints * 0.7) {
      currentPrice = currentPrice * 1.001 // Slight uptrend at the end
    }

    const timeLabel = timeframe === '15m' 
      ? `${String(Math.floor(i / 4)).padStart(2, '0')}:${String((i % 4) * 15).padStart(2, '0')}`
      : timeframe === '1h'
      ? `${String(i).padStart(2, '0')}:00`
      : timeframe === '4h'
      ? `${String(i * 4).padStart(2, '0')}:00`
      : `Day ${i + 1}`

    data.push({
      time: timeLabel,
      price: Math.round(currentPrice * 100) / 100
    })
  }

  return data
}

// Generate mock trading signals
export const generateMockSignals = (count) => {
  const signals = []
  
  for (let i = 0; i < count; i++) {
    const signalType = Math.random() > 0.5 ? 'buy' : 'sell'
    const tokenPair = cryptoPairs[Math.floor(Math.random() * cryptoPairs.length)]
    const pattern = patterns[Math.floor(Math.random() * patterns.length)]
    const indicator = indicators[Math.floor(Math.random() * indicators.length)]
    const explanation = explanations[signalType][Math.floor(Math.random() * explanations[signalType].length)]
    
    signals.push({
      signalId: `signal_${Date.now()}_${i}`,
      tokenPair,
      timestamp: new Date(Date.now() - Math.random() * 24 * 60 * 60 * 1000).toISOString(),
      signalType,
      pattern,
      indicator,
      explanation,
      createdAt: new Date().toISOString()
    })
  }
  
  return signals.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
}

// Generate mock backtest data
export const generateBacktestData = (tokenPair, dateRange) => {
  const days = dateRange === '7d' ? 7 : dateRange === '30d' ? 30 : dateRange === '90d' ? 90 : 365
  const totalTrades = Math.floor(days / 3) + Math.floor(Math.random() * 10)
  const winRate = 55 + Math.floor(Math.random() * 25) // 55-80% win rate
  const avgProfitPerTrade = 50 + Math.random() * 200
  const grossProfit = Math.floor(totalTrades * avgProfitPerTrade)
  const fees = totalTrades * 2.5 // $2.5 per trade
  const netProfit = grossProfit - fees

  // Generate monthly data for the chart
  const monthlyData = []
  const months = Math.max(1, Math.floor(days / 30))
  
  for (let i = 0; i < months; i++) {
    monthlyData.push({
      month: `Month ${i + 1}`,
      profit: Math.floor((netProfit / months) * (0.8 + Math.random() * 0.4)) // Vary monthly profits
    })
  }

  return {
    backtestId: `backtest_${Date.now()}`,
    tokenPair,
    startDate: new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString(),
    endDate: new Date().toISOString(),
    totalTrades,
    winRate,
    grossProfit,
    netProfit,
    monthlyData,
    createdAt: new Date().toISOString()
  }
}