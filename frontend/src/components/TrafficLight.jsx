import React from 'react'

const TrafficLight = ({ currentSignal }) => {
  return (
    <div className="glass-card p-8 flex flex-col items-center space-y-6">
      <h3 className="text-2xl font-bold text-gray-200">Traffic Signal</h3>
      
      <div className="bg-gray-900 rounded-3xl p-6 border-4 border-gray-700 shadow-2xl">
        {/* Red Light */}
        <div className={`w-24 h-24 rounded-full mb-6 transition-all duration-500 ${
          currentSignal === 'red' 
            ? 'bg-red-500 neon-glow-red animate-pulse-slow' 
            : 'bg-red-900/30'
        }`} />
        
        {/* Yellow Light */}
        <div className={`w-24 h-24 rounded-full mb-6 transition-all duration-500 ${
          currentSignal === 'yellow' 
            ? 'bg-yellow-500 neon-glow-yellow animate-pulse-slow' 
            : 'bg-yellow-900/30'
        }`} />
        
        {/* Green Light */}
        <div className={`w-24 h-24 rounded-full transition-all duration-500 ${
          currentSignal === 'green' 
            ? 'bg-green-500 neon-glow-green animate-pulse-slow' 
            : 'bg-green-900/30'
        }`} />
      </div>
      
      <div className="text-center">
        <p className="text-sm text-gray-400">Current Signal</p>
        <p className={`text-3xl font-bold uppercase ${
          currentSignal === 'red' ? 'text-red-500' :
          currentSignal === 'yellow' ? 'text-yellow-500' :
          'text-green-500'
        }`}>
          {currentSignal}
        </p>
      </div>
    </div>
  )
}

export default TrafficLight
