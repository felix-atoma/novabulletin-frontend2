import React from 'react'
import { Link } from 'react-router-dom'
import { 
  Users, 
  BookOpen, 
  FileText, 
  BarChart3, 
  CreditCard,
  Settings
} from 'lucide-react'

const QuickActions = ({ userRole }) => {
  const actions = {
    director: [
      {
        title: 'Gérer les élèves',
        description: 'Ajouter, modifier ou archiver des élèves',
        icon: Users,
        href: '/students',
        color: 'blue'
      },
      {
        title: 'Saisir les notes',
        description: 'Entrer les notes et appréciations',
        icon: BookOpen,
        href: '/grades',
        color: 'green'
      },
      {
        title: 'Générer les bulletins',
        description: 'Créer et publier les bulletins',
        icon: FileText,
        href: '/bulletins/generate',
        color: 'purple'
      },
      {
        title: 'Voir les statistiques',
        description: 'Analyser les performances',
        icon: BarChart3,
        href: '/statistics',
        color: 'yellow'
      }
    ],
    teacher: [
      {
        title: 'Saisir les notes',
        description: 'Entrer les notes de vos classes',
        icon: BookOpen,
        href: '/grades',
        color: 'green'
      },
      {
        title: 'Voir les statistiques',
        description: 'Analyser les résultats de vos élèves',
        icon: BarChart3,
        href: '/statistics',
        color: 'yellow'
      },
      {
        title: 'Générer les bulletins',
        description: 'Préparer les bulletins de vos classes',
        icon: FileText,
        href: '/bulletins',
        color: 'purple'
      }
    ],
    parent: [
      {
        title: 'Voir les bulletins',
        description: 'Consulter les bulletins de vos enfants',
        icon: FileText,
        href: '/parent',
        color: 'purple'
      },
      {
        title: 'Paiements',
        description: 'Gérer les frais scolaires',
        icon: CreditCard,
        href: '/payments',
        color: 'blue'
      }
    ],
    admin: [
      {
        title: 'Gérer les écoles',
        description: 'Administrer les établissements',
        icon: Settings,
        href: '/settings',
        color: 'gray'
      },
      {
        title: 'Statistiques globales',
        description: 'Vue d\'ensemble du système',
        icon: BarChart3,
        href: '/statistics',
        color: 'yellow'
      }
    ]
  }

  const userActions = actions[userRole] || actions.director

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Actions Rapides
        </h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {userActions.map((action, index) => (
            <Link
              key={index}
              to={action.href}
              className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm flex items-center space-x-3 hover:border-gray-400 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary-500 transition-colors"
            >
              <div className="flex-shrink-0">
                <action.icon className={`h-6 w-6 text-${action.color}-600`} />
              </div>
              <div className="flex-1 min-w-0">
                <span className="absolute inset-0" aria-hidden="true" />
                <p className="text-sm font-medium text-gray-900">
                  {action.title}
                </p>
                <p className="text-sm text-gray-500 truncate">
                  {action.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

export default QuickActions