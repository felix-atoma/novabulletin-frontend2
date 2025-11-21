import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  BarChart3, 
  FileText, 
  UserCheck,
  CreditCard,
  Settings
} from 'lucide-react'

const Sidebar = () => {
  const navigation = [
    { name: 'Dashboard', href: '/', icon: LayoutDashboard },
    { name: 'Élèves', href: '/students', icon: Users },
    { name: 'Notes', href: '/grades', icon: BookOpen },
    { name: 'Statistiques', href: '/statistics', icon: BarChart3 },
    { name: 'Bulletins', href: '/bulletins', icon: FileText },
    { name: 'Portail Parent', href: '/parent', icon: UserCheck },
    { name: 'Paiements', href: '/payments', icon: CreditCard },
    { name: 'Paramètres', href: '/settings', icon: Settings },
  ]

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200">
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-primary-50 text-primary-700 border-r-2 border-primary-600'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar