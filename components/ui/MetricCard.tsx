'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { TypeIcon as type, LucideIcon, TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  color: 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'indigo' | 'pink'
  trend?: {
    value: number
    isPositive: boolean
  }
  subtitle?: string
  className?: string
}

const MetricCard: React.FC<MetricCardProps> = ({
  title,
  value,
  icon: Icon,
  color,
  trend,
  subtitle,
  className = ""
}) => {
  const getColorClasses = () => {
    switch (color) {
      case 'blue':
        return {
          gradient: 'from-blue-500 to-indigo-600',
          bg: 'bg-blue-50',
          text: 'text-blue-600',
          border: 'border-blue-200'
        }
      case 'green':
        return {
          gradient: 'from-green-500 to-emerald-600',
          bg: 'bg-green-50',
          text: 'text-green-600',
          border: 'border-green-200'
        }
      case 'yellow':
        return {
          gradient: 'from-yellow-500 to-orange-600',
          bg: 'bg-yellow-50',
          text: 'text-yellow-600',
          border: 'border-yellow-200'
        }
      case 'red':
        return {
          gradient: 'from-red-500 to-pink-600',
          bg: 'bg-red-50',
          text: 'text-red-600',
          border: 'border-red-200'
        }
      case 'purple':
        return {
          gradient: 'from-purple-500 to-indigo-600',
          bg: 'bg-purple-50',
          text: 'text-purple-600',
          border: 'border-purple-200'
        }
      case 'indigo':
        return {
          gradient: 'from-indigo-500 to-purple-600',
          bg: 'bg-indigo-50',
          text: 'text-indigo-600',
          border: 'border-indigo-200'
        }
      case 'pink':
        return {
          gradient: 'from-pink-500 to-rose-600',
          bg: 'bg-pink-50',
          text: 'text-pink-600',
          border: 'border-pink-200'
        }
      default:
        return {
          gradient: 'from-gray-500 to-gray-600',
          bg: 'bg-gray-50',
          text: 'text-gray-600',
          border: 'border-gray-200'
        }
    }
  }

  const colors = getColorClasses()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ 
        scale: 1.02, 
        y: -4,
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        transition: { duration: 0.2 }
      }}
      className={`
        bg-white/80 backdrop-blur-sm rounded-2xl shadow-sm border ${colors.border} 
        overflow-hidden transition-all duration-300 ${className}
      `}
    >
      <div className="p-4 sm:p-6">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-sm font-medium text-gray-600 mb-1 truncate"
            >
              {title}
            </motion.p>
            
            <div className="flex items-baseline space-x-2">
              <motion.p
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                className="text-2xl sm:text-3xl font-bold text-gray-900"
              >
                {value}
              </motion.p>
              
              {trend && (
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className={`flex items-center space-x-1 text-sm font-medium ${
                    trend.isPositive ? 'text-green-600' : 'text-red-600'
                  }`}
                >
                  {trend.isPositive ? (
                    <TrendingUp className="w-4 h-4" />
                  ) : (
                    <TrendingDown className="w-4 h-4" />
                  )}
                  <span>{Math.abs(trend.value)}%</span>
                </motion.div>
              )}
            </div>
            
            {subtitle && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xs text-gray-500 mt-1"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br ${colors.gradient} rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg`}
          >
            <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
          </motion.div>
        </div>
        
        {trend && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4 pt-4 border-t border-gray-100"
          >
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>vs last month</span>
              <span className={trend.isPositive ? 'text-green-600' : 'text-red-600'}>
                {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
              </span>
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default MetricCard
