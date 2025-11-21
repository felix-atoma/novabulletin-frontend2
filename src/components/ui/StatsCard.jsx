import React from 'react'
// Import specific icons instead of LucideIcon
import { Users, TrendingUp, Award, Calendar, BookOpen, DollarSign } from 'lucide-react'

const StatsCard = ({ 
  title, 
  value, 
  change, 
  trend = 'up', 
  icon: IconComponent = Users, // Pass the icon component directly
  color = 'blue' 
}) => {
  // Color configurations
  const colorConfig = {
    blue: { bg: 'bg-blue-50', icon: 'text-blue-600', text: 'text-blue-600' },
    green: { bg: 'bg-green-50', icon: 'text-green-600', text: 'text-green-600' },
    purple: { bg: 'bg-purple-50', icon: 'text-purple-600', text: 'text-purple-600' },
    orange: { bg: 'bg-orange-50', icon: 'text-orange-600', text: 'text-orange-600' }
  }

  const colors = colorConfig[color] || colorConfig.blue

  return (
    <div className={`${colors.bg} overflow-hidden shadow rounded-lg`}>
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <IconComponent className={`h-6 w-6 ${colors.icon}`} />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
              <dd className="flex items-baseline">
                <div className={`text-2xl font-semibold ${colors.text}`}>{value}</div>
                {change && (
                  <div className={`ml-2 text-sm font-semibold ${
                    trend === 'up' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {trend === 'up' ? '↑' : '↓'} {change}
                  </div>
                )}
              </dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCard