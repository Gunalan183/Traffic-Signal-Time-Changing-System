import React, { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { getDashboardData } from '../services/api'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
)

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    fetchDashboardData()
    
    // Refresh every 10 seconds
    const interval = setInterval(fetchDashboardData, 10000)
    return () => clearInterval(interval)
  }, [])
  
  const fetchDashboardData = async () => {
    try {
      const response = await getDashboardData()
      setDashboardData(response.data)
      setLoading(false)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
      setLoading(false)
    }
  }
  
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-16">
          <div className="animate-spin w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-400">Loading dashboard data...</p>
        </div>
      </div>
    )
  }
  
  if (!dashboardData) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <div className="glass-card p-16">
          <div className="text-6xl mb-6">📊</div>
          <h3 className="text-2xl font-bold text-gray-300 mb-4">No Data Available</h3>
          <p className="text-gray-500">Run some simulations first to see analytics</p>
        </div>
      </div>
    )
  }
  
  // Prepare chart data
  const chartData = {
    labels: dashboardData.traffic_history.slice(0, 20).reverse().map((item, index) => `#${index + 1}`),
    datasets: [
      {
        label: 'Vehicle Count',
        data: dashboardData.traffic_history.slice(0, 20).reverse().map(item => item.vehicle_count),
        borderColor: 'rgb(34, 197, 94)',
        backgroundColor: 'rgba(34, 197, 94, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 6,
        pointHoverRadius: 8,
        pointBackgroundColor: 'rgb(34, 197, 94)',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
      }
    ]
  }
  
  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        labels: {
          color: '#9ca3af',
          font: {
            size: 14
          }
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1,
        padding: 12,
        displayColors: false
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: '#9ca3af'
        }
      },
      x: {
        grid: {
          color: 'rgba(255, 255, 255, 0.1)'
        },
        ticks: {
          color: '#9ca3af'
        }
      }
    }
  }
  
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
          Traffic Analytics Dashboard
        </h1>
        <p className="text-gray-400">Real-time insights and historical data</p>
      </div>
      
      {/* Stats Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <div className="glass-card p-6 hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 text-sm font-semibold">Total Simulations</h3>
            <span className="text-3xl">🔄</span>
          </div>
          <div className="text-4xl font-bold text-green-400">
            {dashboardData.total_simulations}
          </div>
          <p className="text-xs text-gray-500 mt-2">All-time count</p>
        </div>
        
        <div className="glass-card p-6 hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 text-sm font-semibold">Average Density</h3>
            <span className="text-3xl">📊</span>
          </div>
          <div className="text-4xl font-bold text-yellow-400">
            {dashboardData.average_density}
          </div>
          <p className="text-xs text-gray-500 mt-2">vehicles per simulation</p>
        </div>
        
        <div className="glass-card p-6 hover:scale-105 transition-transform duration-300">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-400 text-sm font-semibold">Peak Traffic</h3>
            <span className="text-3xl">🚗</span>
          </div>
          <div className="text-4xl font-bold text-red-400">
            {dashboardData.peak_traffic_count}
          </div>
          <p className="text-xs text-gray-500 mt-2">maximum vehicles detected</p>
        </div>
      </div>
      
      {/* Chart */}
      <div className="glass-card p-8 mb-8">
        <h3 className="text-2xl font-bold mb-6">Vehicle Count History</h3>
        <div className="h-96">
          <Line data={chartData} options={chartOptions} />
        </div>
      </div>
      
      {/* Traffic History Table */}
      <div className="glass-card p-8">
        <h3 className="text-2xl font-bold mb-6">Recent Traffic Logs</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">#</th>
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">Lane</th>
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">Vehicles</th>
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">Density</th>
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">Green Time</th>
                <th className="text-left py-4 px-4 text-gray-400 font-semibold">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {dashboardData.traffic_history.slice(0, 10).map((item, index) => (
                <tr key={index} className="border-b border-gray-800 hover:bg-white/5 transition-colors">
                  <td className="py-4 px-4 text-gray-300">{index + 1}</td>
                  <td className="py-4 px-4">
                    <span className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-sm">
                      {item.lane_id}
                    </span>
                  </td>
                  <td className="py-4 px-4 font-bold text-white">{item.vehicle_count}</td>
                  <td className="py-4 px-4">
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      item.density_level === 'Low' ? 'bg-green-500/20 text-green-400' :
                      item.density_level === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {item.density_level}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-green-400 font-semibold">{item.green_time}s</td>
                  <td className="py-4 px-4 text-gray-400 text-sm">
                    {new Date(item.created_at).toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
