import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { 
  LayoutDashboard, 
  Users, 
  BookOpen, 
  BarChart3, 
  FileText, 
  UserCheck,
  CreditCard,
  Settings,
  School,
  UserPlus,
  Building,
  User,
  Layers,
  Download,
  FileCheck
} from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const Sidebar = () => {
  const { user } = useAuth();
  const location = useLocation();

  // Base navigation items for all roles
  const baseNavigation = [
    { 
      name: 'Tableau de Bord', 
      href: '/dashboard', 
      icon: LayoutDashboard, 
      roles: ['admin', 'director', 'teacher', 'student', 'parent'] 
    },
    { 
      name: 'Élèves', 
      href: '/students', 
      icon: Users, 
      roles: ['admin', 'director', 'teacher'] 
    },
    { 
      name: 'Classes', 
      href: '/classes', 
      icon: Layers, 
      roles: ['admin', 'director', 'teacher'] 
    },
    { 
      name: 'Notes', 
      href: '/grades', 
      icon: BookOpen, 
      roles: ['admin', 'director', 'teacher'] 
    },
    { 
      name: 'Statistiques', 
      href: '/statistics', 
      icon: BarChart3, 
      roles: ['admin', 'director', 'teacher'] 
    },
    { 
      name: 'Bulletins', 
      href: '/bulletins', 
      icon: FileText, 
      roles: ['admin', 'director', 'teacher', 'student'] 
    },
    { 
      name: 'Documents PDF', 
      href: '/pdf-documents', 
      icon: Download, 
      roles: ['admin', 'director', 'teacher'] 
    },
    { 
      name: 'Paiements', 
      href: '/payments', 
      icon: CreditCard, 
      roles: ['admin', 'director', 'parent', 'student'] 
    },
  ]

  // Role-specific navigation items
  const roleSpecificNavigation = {
    admin: [
      { name: 'Écoles', href: '/schools', icon: Building },
      { name: 'Approbations', href: '/admin/registrations', icon: UserPlus },
    ],
    director: [
      { name: 'Écoles', href: '/schools', icon: Building },
      { name: 'Approbations', href: '/admin/registrations', icon: UserPlus },
    ],
    teacher: [
      { name: 'Générer Bulletin', href: '/bulletins/generate', icon: FileText },
    ],
    student: [
      // Student-specific routes can be added here if needed
    ],
    parent: [
      { name: 'Portail Parent', href: '/parent', icon: UserCheck },
    ]
  }

  // Settings item for all roles
  const settingsItem = { 
    name: 'Paramètres', 
    href: '/settings', 
    icon: Settings, 
    roles: ['admin', 'director', 'teacher', 'student', 'parent'] 
  }

  // Filter navigation based on user role
  const filteredNavigation = [
    ...baseNavigation.filter(item => item.roles.includes(user?.role)),
    ...(roleSpecificNavigation[user?.role] || []),
    settingsItem
  ]

  // Group navigation items
  const mainItems = filteredNavigation.filter(item => 
    !['Paramètres'].includes(item.name)
  )
  const settingsItems = filteredNavigation.filter(item => 
    ['Paramètres'].includes(item.name)
  )

  const getNavLinkClass = (isActive) => 
    `flex items-center space-x-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-600 shadow-sm'
        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
    }`

  const getRoleDisplayName = (role) => {
    const roleNames = {
      'admin': 'Administrateur',
      'director': 'Directeur',
      'teacher': 'Enseignant',
      'parent': 'Parent',
      'student': 'Élève'
    }
    return roleNames[role] || role
  }

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200 fixed left-0 top-0 h-full z-40 flex flex-col">
      {/* Logo/School Header */}
      <div className="p-6 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
            <School className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <h1 className="font-bold text-gray-800 text-lg">NovaBulletin</h1>
            {user?.school?.name && (
              <p className="text-xs text-gray-500 truncate">{user.school.name}</p>
            )}
          </div>
        </div>
      </div>

      {/* User Info */}
      <div className="p-4 border-b border-gray-200 flex-shrink-0">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-blue-600" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-800 truncate">
              {user?.firstName} {user?.lastName}
            </p>
            <p className="text-xs text-gray-500 capitalize truncate">
              {getRoleDisplayName(user?.role)}
            </p>
          </div>
        </div>
      </div>

      {/* Main Navigation - Scrollable */}
      <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
        <div className="space-y-1">
          {mainItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => getNavLinkClass(isActive)}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </div>

        {/* Settings Section */}
        <div className="pt-4 mt-4 border-t border-gray-200">
          {settingsItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink
                key={item.name}
                to={item.href}
                className={({ isActive }) => getNavLinkClass(isActive)}
              >
                <Icon className="h-5 w-5 flex-shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            )
          })}
        </div>
      </nav>

      {/* Quick Stats Footer */}
      <div className="p-4 border-t border-gray-200 bg-gray-50 flex-shrink-0">
        <div className="text-xs text-gray-600">
          <div className="flex justify-between items-center mb-1">
            <span>Année scolaire:</span>
            <span className="font-medium">2024-2025</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Trimestre:</span>
            <span className="font-medium">1er</span>
          </div>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar