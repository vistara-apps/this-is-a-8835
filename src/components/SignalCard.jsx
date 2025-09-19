import React from 'react'
import { TrendingUp, TrendingDown, Clock, Target } from 'lucide-react'

const SignalCard = ({ signal, onClick, subscriptionTier }) => {
  const isBullish = signal.signalType === 'buy'
  const Icon = isBullish ? TrendingUp : TrendingDown
  
  const canViewDetails = subscriptionTier === 'Analyst' || subscriptionTier === 'Pro'

  return (
    <div 
      className="signal-card p-4 cursor-pointer hover:border-accent/50 transition-all hover:shadow-lg"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-semibold text-lg">{signal.tokenPair}</h3>
          <p className="text-sm text-text/60">
            {new Date(signal.timestamp).toLocaleDateString()} at{' '}
            {new Date(signal.timestamp).toLocaleTimeString([], { 
              hour: '2-digit', 
              minute: '2-digit' 
            })}
          </p>
        </div>
        <div className={`flex items-center space-x-1 px-2 py-1 rounded-md ${
          isBullish 
            ? 'bg-success/20 text-success' 
            : 'bg-danger/20 text-danger'
        }`}>
          <Icon className="w-4 h-4" />
          <span className="text-sm font-medium">
            {signal.signalType.toUpperCase()}
          </span>
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center space-x-2">
          <Target className="w-4 h-4 text-accent" />
          <span className="text-sm">{signal.pattern}</span>
        </div>
        
        <div className="flex items-center space-x-2">
          <Clock className="w-4 h-4 text-text/60" />
          <span className="text-sm text-text/60">{signal.indicator}</span>
        </div>
      </div>

      {canViewDetails && (
        <div className="mt-3 p-2 bg-bg rounded border border-accent/20">
          <p className="text-sm text-accent">{signal.explanation}</p>
        </div>
      )}

      {!canViewDetails && (
        <div className="mt-3 p-2 bg-primary/10 rounded border border-primary/20">
          <p className="text-xs text-text/60">
            Upgrade to Analyst plan to see signal explanations
          </p>
        </div>
      )}
    </div>
  )
}

export default SignalCard