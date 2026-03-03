import React from 'react'

const DensityCard = ({ vehicleCount, densityLevel, greenTime, laneId }) => {
  const getDensityColor = () => {
    if (densityLevel === 'Low') return 'from-green-500 to-emerald-600'
    if (densityLevel === 'Medium') return 'from-yellow-500 to-orange-600'
    return 'from-red-500 to-rose-600'
  }
  
  const getDensityBadge = () => {
    if (densityLevel === 'Low') return 'bg-green-500/20 text-green-400 border-green-500/50'
    if (densityLevel === 'Medium') return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50'
    return 'bg-red-500/20 text-red-400 border-red-500/50'
  }
  
  return (
    <div className="glass-card p-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-200">Traffic Density</h3>
        <span className={`px-4 py-1 rounded-full text-sm font-semibold border ${getDensityBadge()}`}>
          {laneId}
        </span>
      </div>
      
      <div className="space-y-6">
        {/* Vehicle Count */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">Vehicle Count</p>
          <div className={`text-6xl font-bold bg-gradient-to-r ${getDensityColor()} bg-clip-text text-transparent`}>
            {vehicleCount}
          </div>
          <p className="text-xs text-gray-500 mt-1">vehicles detected</p>
        </div>
        
        {/* Density Level */}
        <div className="text-center">
          <p className="text-sm text-gray-400 mb-2">Density Level</p>
          <div className={`inline-block px-8 py-3 rounded-xl bg-gradient-to-r ${getDensityColor()} text-white font-bold text-2xl`}>
            {densityLevel}
          </div>
        </div>
        
        {/* Green Time */}
        <div className="text-center pt-4 border-t border-gray-700">
          <p className="text-sm text-gray-400 mb-2">Allocated Green Time</p>
          <div className="flex items-center justify-center space-x-2">
            <span className="text-4xl font-bold text-green-400">{greenTime}</span>
            <span className="text-lg text-gray-400">seconds</span>
          </div>
        </div>
        
        {/* Progress Bar */}
        <div className="pt-4">
          <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${getDensityColor()} transition-all duration-1000 ease-out`}
              style={{ width: `${vehicleCount}%` }}
            />
          </div>
          <div className="flex justify-between text-xs text-gray-500 mt-1">
            <span>0</span>
            <span>50</span>
            <span>100</span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DensityCard
