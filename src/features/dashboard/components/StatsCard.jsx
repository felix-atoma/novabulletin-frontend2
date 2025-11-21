import React from 'react';
// Remove the LucideIcon import and import specific icons instead
import { Users, TrendingUp, DollarSign, ShoppingCart, Activity } from 'lucide-react';

const StatsCard = ({ title, value, icon: iconName, trend, color = 'blue', subtitle }) => {
  // Map icon names to actual icon components
  const getIconComponent = (name) => {
    const iconMap = {
      users: Users,
      trending: TrendingUp,
      dollar: DollarSign,
      cart: ShoppingCart,
      activity: Activity,
      // Add more icons as needed
    };
    return iconMap[name] || Users; // Fallback to Users icon
  };

  const IconComponent = getIconComponent(iconName);

  const colorClasses = {
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    red: 'bg-red-50 text-red-600',
    purple: 'bg-purple-50 text-purple-600'
  }

  const trendColors = {
    positive: 'text-green-600',
    negative: 'text-red-600',
    neutral: 'text-gray-600'
  }

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <IconComponent className={`h-6 w-6 ${colorClasses[color]}`} />
          </div>
          <div className="ml-5 w-0 flex-1">
            <dl>
              <dt className="text-sm font-medium text-gray-500 truncate">
                {title}
              </dt>
              <dd className="text-lg font-semibold text-gray-900">
                {value}
              </dd>
              {subtitle && (
                <dd className="text-sm text-gray-500">
                  {subtitle}
                </dd>
              )}
              {trend && (
                <dd className={`text-xs font-medium ${trendColors[trend.type]}`}>
                  {trend.type === 'positive' ? '↑' : trend.type === 'negative' ? '↓' : '→'} {trend.value}
                  {trend.label && <span className="text-gray-500 ml-1">{trend.label}</span>}
                </dd>
              )}
            </dl>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StatsCard