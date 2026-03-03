import React, { useState, useEffect, useRef } from 'react'
import TrafficLight from '../components/TrafficLight'
import CountdownTimer from '../components/CountdownTimer'
import DensityCard from '../components/DensityCard'
import { generateTraffic, logTraffic } from '../services/api'

const Simulation = () => {
  const [trafficData, setTrafficData] = useState(null)
  const [currentSignal, setCurrentSignal] = useState('red')
  const [timeLeft, setTimeLeft] = useState(0)
  const [totalTime, setTotalTime] = useState(0)
  const [isAutoMode, setIsAutoMode] = useState(false)
  const [isSimulating, setIsSimulating] = useState(false)
  const [selectedLane, setSelectedLane] = useState('Lane-1')
  
  const intervalRef = useRef(null)
  const autoIntervalRef = useRef(null)
  
  const lanes = ['Lane-1', 'Lane-2', 'Lane-3', 'Lane-4']
  
  // Run simulation
  const runSimulation = async () => {
    try {
      setIsSimulating(true)
      
      // Generate traffic data
      const response = await generateTraffic(selectedLane)
      const data = response.data
      setTrafficData(data)
      
      // Log to database
      await logTraffic({
        vehicle_count: data.vehicle_count,
        density_level: data.density_level,
        green_time: data.green_time,
        lane_id: data.lane_id
      })
      
      // Start signal cycle
      startSignalCycle(data.green_time)
      
    } catch (error) {
      console.error('Simulation error:', error)
      alert('Failed to run simulation. Make sure the backend is running.')
      setIsSimulating(false)
    }
  }
  
  // Start signal cycle (Red -> Green -> Yellow -> Red)
  const startSignalCycle = (greenTime) => {
    // Clear any existing interval
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    
    let phase = 'green'
    let timer = greenTime
    
    setCurrentSignal('green')
    setTimeLeft(greenTime)
    setTotalTime(greenTime)
    
    intervalRef.current = setInterval(() => {
      timer--
      setTimeLeft(timer)
      
      if (timer <= 0) {
        if (phase === 'green') {
          // Switch to yellow
          phase = 'yellow'
          timer = 5
          setCurrentSignal('yellow')
          setTimeLeft(5)
          setTotalTime(5)
        } else if (phase === 'yellow') {
          // Switch to red and end simulation
          setCurrentSignal('red')
          setTimeLeft(0)
          setTotalTime(0)
          clearInterval(intervalRef.current)
          setIsSimulating(false)
        }
      }
    }, 1000)
  }
  
  // Toggle auto mode
  const toggleAutoMode = () => {
    setIsAutoMode(!isAutoMode)
  }
  
  // Auto simulation effect
  useEffect(() => {
    if (isAutoMode && !isSimulating) {
      autoIntervalRef.current = setInterval(() => {
        runSimulation()
      }, 30000) // Run every 30 seconds
      
      // Run immediately when auto mode is enabled
      runSimulation()
    } else {
      if (autoIntervalRef.current) {
        clearInterval(autoIntervalRef.current)
      }
    }
    
    return () => {
      if (autoIntervalRef.current) {
        clearInterval(autoIntervalRef.current)
      }
    }
  }, [isAutoMode, isSimulating])
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
      if (autoIntervalRef.current) clearInterval(autoIntervalRef.current)
    }
  }, [])
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
          Live Traffic Simulation
        </h1>
        <p className="text-gray-400">Watch adaptive signal timing in action</p>
      </div>
      
      {/* Controls */}
      <div className="glass-card p-6 mb-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <label className="text-gray-300">Select Lane:</label>
            <select
              value={selectedLane}
              onChange={(e) => setSelectedLane(e.target.value)}
              disabled={isSimulating}
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-green-500"
            >
              {lanes.map(lane => (
                <option key={lane} value={lane}>{lane}</option>
              ))}
            </select>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={runSimulation}
              disabled={isSimulating || isAutoMode}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                isSimulating || isAutoMode
                  ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:scale-105 shadow-lg hover:shadow-green-500/50'
              }`}
            >
              {isSimulating ? 'Simulating...' : 'Run Simulation'}
            </button>
            
            <button
              onClick={toggleAutoMode}
              className={`px-8 py-3 rounded-lg font-semibold transition-all duration-300 ${
                isAutoMode
                  ? 'bg-gradient-to-r from-red-500 to-rose-600 text-white'
                  : 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white hover:scale-105'
              }`}
            >
              {isAutoMode ? '⏸ Stop Auto Mode' : '▶ Auto Mode (30s)'}
            </button>
          </div>
        </div>
      </div>
      
      {/* Simulation Display */}
      {trafficData ? (
        <div className="grid lg:grid-cols-3 gap-8">
          <TrafficLight currentSignal={currentSignal} />
          <CountdownTimer timeLeft={timeLeft} totalTime={totalTime} signal={currentSignal} />
          <DensityCard
            vehicleCount={trafficData.vehicle_count}
            densityLevel={trafficData.density_level}
            greenTime={trafficData.green_time}
            laneId={trafficData.lane_id}
          />
        </div>
      ) : (
        <div className="glass-card p-16 text-center">
          <div className="text-6xl mb-6">🚦</div>
          <h3 className="text-2xl font-bold text-gray-300 mb-4">No Simulation Running</h3>
          <p className="text-gray-500">Click "Run Simulation" or enable "Auto Mode" to start</p>
        </div>
      )}
      
      {/* Signal Timing Info */}
      <div className="glass-card p-8 mt-8">
        <h3 className="text-xl font-bold mb-6 text-center">Adaptive Signal Logic</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="text-center p-6 bg-green-500/10 rounded-xl border border-green-500/30">
            <div className="text-4xl font-bold text-green-400 mb-2">20s</div>
            <div className="text-sm text-gray-400">Low Traffic (0-30 vehicles)</div>
          </div>
          <div className="text-center p-6 bg-yellow-500/10 rounded-xl border border-yellow-500/30">
            <div className="text-4xl font-bold text-yellow-400 mb-2">40s</div>
            <div className="text-sm text-gray-400">Medium Traffic (31-70 vehicles)</div>
          </div>
          <div className="text-center p-6 bg-red-500/10 rounded-xl border border-red-500/30">
            <div className="text-4xl font-bold text-red-400 mb-2">60s</div>
            <div className="text-sm text-gray-400">High Traffic (71-100 vehicles)</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Simulation
