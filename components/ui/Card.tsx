'use client'

import React from 'react'
import { motion } from 'framer-motion'

interface CardProps {
  children: React.ReactNode
  title?: string
  subtitle?: string
  action?: React.ReactNode
  className?: string
  hover?: boolean
  gradient?: boolean
}

const Card: React.FC<CardProps> = ({ 
  children, 
  title, 
  subtitle, 
  action, 
  className = '',
  hover = true,
  gradient = false
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { 
        y: -4, 
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
        transition: { duration: 0.2 }
      } : undefined}
      className={`
        ${gradient 
          ? 'bg-gradient-to-br from-white to-gray-50/50' 
          : 'bg-white/80 backdrop-blur-sm'
        }
        rounded-2xl shadow-sm border border-gray-200/50 overflow-hidden
        transition-all duration-300
        ${className}
      `}
    >
      {(title || subtitle || action) && (
        <div className="px-4 sm:px-6 py-4 border-b border-gray-100/50">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-2 sm:space-y-0">
            <div className="min-w-0 flex-1">
              {title && (
                <motion.h3
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-lg sm:text-xl font-semibold text-gray-800 truncate"
                >
                  {title}
                </motion.h3>
              )}
              {subtitle && (
                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="text-sm text-gray-600 mt-1"
                >
                  {subtitle}
                </motion.p>
              )}
            </div>
            {action && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex-shrink-0"
              >
                {action}
              </motion.div>
            )}
          </div>
        </div>
      )}
      <div className="px-4 sm:px-6 py-4 sm:py-6">
        {children}
      </div>
    </motion.div>
  )
}

export default Card
