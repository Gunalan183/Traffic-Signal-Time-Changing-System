import React from 'react'

const CountdownTimer = ({ timeLeft, totalTime, signal }) => {
  const percentage = (timeLeft / totalTime) * 100
  
  const getColor = () => {
    if (signal === 'red') return 'text-red-500'
    if (signal === 'yellow') return 'text-yellow-500'
    return 'text-green-500'
  }
  
  const getGradient = () => {
    if (signal === 'red') return 'from-red-500 to-red-600'
    if (signal === 'yellow') return 'from-yellow-500 to-yellow-600'
    return 'from-green-500 to-green-600'
  }
  
  return (
    <div className="glass-card p-8">
      <h3 className="text-xl font-bold text-gray-200 mb-6 text-center">Countdown Timer</h3>
      
      <div className="relative w-48 h-48 mx-auto">
        {/* Background Circle */}
        <svg className="transform -rotate-90 w-48 h-48">
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            className="text-gray-700"
          />
          <circle
            cx="96"
            cy="96"
            r="88"
            stroke="currentColor"
            strokeWidth="12"
            fill="none"
            strokeDasharray={`${2 * Math.PI * 88}`}
            strokeDashoffset={`${2 * Math.PI * 88 * (1 - percentage / 100)}`}
            className={`${getColor()} transition-all duration-1000 ease-linear`}
            strokeLinecap="round"
          />
        </svg>
        
        {/* Timer Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`text-6xl font-bold ${getColor()}`}>
            {timeLeft}
          </span>
          <span className="text-sm text-gray-400 mt-2">seconds</span>
        </div>
      </div>
      
      <div className="mt-6 text-center">
        <div className={`inline-block px-6 py-2 rounded-full bg-gradient-to-r ${getGradient()} text-white font-semibold`}>
          {signal.toUpperCase()} SIGNAL
        </div>
      </div>
    </div>
  )
}

export default CountdownTimer
