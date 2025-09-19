import React from 'react'
import { ArrowLeft, TrendingUp, TrendingDown, Clock, Target, Info } from 'lucide-react'

const SignalDetails = ({ signal, onBack }) => {
  if (!signal) return null

  const isBullish = signal.signalType === 'buy'
  const Icon = isBullish ? TrendingUp : TrendingDown

  return (
    <div className="max-w-4xl mx-auto p-4">
      <button
        onClick={onBack}
        className="flex items-center space-x-2 text-accent hover:text-accent/80 mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Dashboard</span>
      </button>

      <div className="signal-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 space-y-4 sm:space-y-0">
          <div>
            <h1 className="text-3xl font-bold mb-2">{signal.tokenPair}</h1>
            <p className="text-text/60">
              Signal generated on {new Date(signal.timestamp).toLocaleDateString()} at{' '}
              {new Date(signal.timestamp).toLocaleTimeString()}
            </p>
          </div>
          
          <div className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${
            isBullish 
              ? 'bg-success/20 text-success' 
              : 'bg-danger/20 text-danger'
          }`}>
            <Icon className="w-6 h-6" />
            <span className="text-xl font-semibold">
              {signal.signalType.toUpperCase()} SIGNAL
            </span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="bg-bg p-4 rounded-lg border border-primary/20">
              <div className="flex items-center space-x-2 mb-2">
                <Target className="w-5 h-5 text-accent" />
                <h3 className="font-semibold">Pattern Detected</h3>
              </div>
              <p className="text-text/80">{signal.pattern}</p>
            </div>

            <div className="bg-bg p-4 rounded-lg border border-primary/20">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="w-5 h-5 text-accent" />
                <h3 className="font-semibold">Technical Indicator</h3>
              </div>
              <p className="text-text/80">{signal.indicator}</p>
            </div>
          </div>

          <div className="bg-bg p-4 rounded-lg border border-primary/20">
            <div className="flex items-center space-x-2 mb-2">
              <Info className="w-5 h-5 text-accent" />
              <h3 className="font-semibold">Signal Explanation</h3>
            </div>
            <p className="text-text/80 leading-relaxed">{signal.explanation}</p>
          </div>
        </div>

        <div className="mt-6 p-4 bg-accent/10 border border-accent/20 rounded-lg">
          <h3 className="font-semibold text-accent mb-2">Risk Management Reminder</h3>
          <p className="text-sm text-text/80">
            This signal is for informational purposes only and should not be considered as financial advice. 
            Always conduct your own research and consider your risk tolerance before making any trading decisions. 
            Consider setting stop losses and take profit levels according to your trading strategy.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignalDetails