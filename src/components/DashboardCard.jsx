import React from 'react'

export default function DashboardCard({ 
  title, 
  value, 
  subtitle, 
  icon: Icon, 
  trend, 
  className = '',
  children 
}) {
  return (
    <div className={`card p-6 ${className}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-medium text-text-secondary">{title}</h3>
        {Icon && <Icon className="w-5 h-5 text-text-secondary" />}
      </div>
      
      {children || (
        <div>
          <div className="text-2xl font-bold text-text-primary mb-1">{value}</div>
          {subtitle && (
            <div className="flex items-center space-x-2">
              <span className="text-sm text-text-secondary">{subtitle}</span>
              {trend && (
                <span className={`text-xs px-2 py-1 rounded-full ${
                  trend.type === 'up' 
                    ? 'bg-green-500/20 text-green-400' 
                    : 'bg-red-500/20 text-red-400'
                }`}>
                  {trend.value}
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}