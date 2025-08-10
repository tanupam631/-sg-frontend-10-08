import React from 'react'
import { Eye, Heart, Users, TrendingUp, TrendingDown } from 'lucide-react'

interface PerformanceMetric {
  label: string
  value: string
  trend: 'up' | 'down'
  percentage: string
  icon: React.ComponentType<{ className?: string }>
}

export const PerformanceSnapshot: React.FC = () => {
  const metrics: PerformanceMetric[] = [
    {
      label: 'Post Views',
      value: '12,834',
      trend: 'up',
      percentage: '+18%',
      icon: Eye
    },
    {
      label: 'Engagements',
      value: '952',
      trend: 'up',
      percentage: '+24%',
      icon: Heart
    },
    {
      label: 'New Connections',
      value: '47',
      trend: 'down',
      percentage: '-8%',
      icon: Users
    }
  ]

  return (
    <div className="bg-[#111827] rounded-2xl border border-white/10 p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold text-white mb-2">Recent Performance</h3>
        <p className="text-[#F9FAFB]/70 text-sm">Your last 7 days on LinkedIn</p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon
          const TrendIcon = metric.trend === 'up' ? TrendingUp : TrendingDown
          const trendColor = metric.trend === 'up' ? 'text-green-400' : 'text-red-400'
          
          return (
            <div key={index} className="bg-[#1F2937] rounded-xl p-4 border border-white/5">
              {/* Icon and Label */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-[#4F46E5]/20 rounded-lg flex items-center justify-center">
                    <Icon className="w-4 h-4 text-[#4F46E5]" />
                  </div>
                  <span className="text-sm text-[#F9FAFB]/70">{metric.label}</span>
                </div>
              </div>

              {/* Value */}
              <div className="mb-2">
                <span className="text-2xl font-bold text-white">{metric.value}</span>
              </div>

              {/* Trend */}
              <div className="flex items-center space-x-1">
                <TrendIcon className={`w-4 h-4 ${trendColor}`} />
                <span className={`text-sm font-medium ${trendColor}`}>
                  {metric.percentage}
                </span>
                <span className="text-xs text-[#F9FAFB]/50">vs last week</span>
              </div>
            </div>
          )
        })}
      </div>

      {/* View Full Analytics Link */}
      <div className="mt-6 pt-4 border-t border-white/10">
        <a 
          href="#" 
          className="inline-flex items-center text-sm font-medium text-[#4F46E5] hover:text-[#7C3AED] transition-colors"
        >
          View full analytics
          <TrendingUp className="w-4 h-4 ml-1" />
        </a>
      </div>
    </div>
  )
}

export default PerformanceSnapshot

