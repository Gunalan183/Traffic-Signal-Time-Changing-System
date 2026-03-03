import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()
  
  const isActive = (path) => location.pathname === path
  
  return (
    <nav className="glass-card mx-4 mt-4 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-emerald-600 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🚦</span>
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent">
            Adaptive Traffic System
          </span>
        </Link>
        
        <div className="flex space-x-2">
          <Link
            to="/"
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              isActive('/') 
                ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                : 'hover:bg-white/5 text-gray-300'
            }`}
          >
            Home
          </Link>
          <Link
            to="/simulation"
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              isActive('/simulation') 
                ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                : 'hover:bg-white/5 text-gray-300'
            }`}
          >
            Simulation
          </Link>
          <Link
            to="/dashboard"
            className={`px-6 py-2 rounded-lg transition-all duration-300 ${
              isActive('/dashboard') 
                ? 'bg-green-500/20 text-green-400 border border-green-500/50' 
                : 'hover:bg-white/5 text-gray-300'
            }`}
          >
            Dashboard
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
