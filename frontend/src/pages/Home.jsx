import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
          Adaptive Traffic Signal System
        </h1>
        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
          An intelligent web-based traffic management system that dynamically adjusts 
          signal timing based on real-time vehicle density using adaptive algorithms.
        </p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8 mb-16">
        {/* Feature 1 */}
        <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <span className="text-3xl">🚗</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-center">Smart Detection</h3>
          <p className="text-gray-400 text-center">
            Simulates vehicle density from 0-100 and classifies traffic into Low, Medium, and High categories.
          </p>
        </div>
        
        {/* Feature 2 */}
        <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <span className="text-3xl">⚡</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-center">Adaptive Timing</h3>
          <p className="text-gray-400 text-center">
            Dynamically calculates green signal duration: 20s for Low, 40s for Medium, 60s for High traffic.
          </p>
        </div>
        
        {/* Feature 3 */}
        <div className="glass-card p-8 hover:scale-105 transition-transform duration-300">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <span className="text-3xl">📊</span>
          </div>
          <h3 className="text-2xl font-bold mb-4 text-center">Real-time Analytics</h3>
          <p className="text-gray-400 text-center">
            Comprehensive dashboard with traffic history, peak analysis, and visual charts.
          </p>
        </div>
      </div>
      
      <div className="glass-card p-12 text-center">
        <h2 className="text-3xl font-bold mb-6">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="space-y-3">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">1</div>
            <p className="text-gray-300">Generate random vehicle count (0-100)</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">2</div>
            <p className="text-gray-300">Classify density level based on count</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">3</div>
            <p className="text-gray-300">Calculate adaptive green signal time</p>
          </div>
          <div className="space-y-3">
            <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center mx-auto text-xl font-bold">4</div>
            <p className="text-gray-300">Log data and display live animation</p>
          </div>
        </div>
        
        <Link
          to="/simulation"
          className="inline-block px-12 py-4 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl text-white font-bold text-lg hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-green-500/50"
        >
          Start Simulation →
        </Link>
      </div>
      
      <div className="mt-16 text-center text-gray-500">
        <p className="mb-2">Tech Stack: React.js • Tailwind CSS • Flask • MongoDB • Chart.js</p>
        <p>Built with modern web technologies for optimal performance</p>
      </div>
    </div>
  )
}

export default Home
