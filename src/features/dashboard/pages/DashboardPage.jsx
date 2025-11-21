// features/dashboard/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react'
import { useAuth } from '../../../contexts/AuthContext'
import { useSchool } from '../../../contexts/SchoolContext'
import { Link } from 'react-router-dom'
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  TrendingUp,
  AlertTriangle,
  FileText,
  DollarSign,
  Calendar,
  Award,
  UserPlus,
  ClipboardList,
  BarChart3,
  Settings,
  Bell,
  ArrowRight
} from 'lucide-react'

const DashboardPage = () => {
  const { user } = useAuth()
  const { school } = useSchool()
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    averageSuccessRate: 0,
    pendingPayments: 0,
    recentActivity: []
  })

  useEffect(() => {
    // TODO: Fetch real data from API
    setStats({
      totalStudents: 245,
      totalTeachers: 18,
      averageSuccessRate: 78.5,
      pendingPayments: 12,
      recentActivity: [
        { 
          type: 'grade', 
          description: 'Nouvelles notes ajoutées en Mathématiques', 
          time: '2 heures',
          icon: BookOpen,
          color: 'blue'
        },
        { 
          type: 'bulletin', 
          description: 'Bulletins du 2ème trimestre publiés', 
          time: '1 jour',
          icon: FileText,
          color: 'green'
        },
        { 
          type: 'payment', 
          description: 'Paiement reçu - Famille Johnson', 
          time: '2 jours',
          icon: DollarSign,
          color: 'yellow'
        },
        { 
          type: 'student', 
          description: 'Nouvel élève inscrit - Marie Dupont', 
          time: '3 jours',
          icon: UserPlus,
          color: 'purple'
        }
      ]
    })
  }, [])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Bonjour'
    if (hour < 18) return 'Bon après-midi'
    return 'Bonsoir'
  }

  // Quick actions based on user role
  const getQuickActions = () => {
    const baseActions = [
      {
        title: 'Voir les élèves',
        description: 'Liste complète des élèves',
        icon: Users,
        color: 'blue',
        link: '/students'
      },
      {
        title: 'Statistiques',
        description: 'Analyses et rapports',
        icon: BarChart3,
        color: 'purple',
        link: '/statistics'
      }
    ]

    const roleActions = {
      director: [
        ...baseActions,
        {
          title: 'Gérer les paiements',
          description: `${stats.pendingPayments} en attente`,
          icon: DollarSign,
          color: 'green',
          link: '/payments'
        },
        {
          title: 'Générer bulletins',
          description: 'Créer les bulletins scolaires',
          icon: FileText,
          color: 'red',
          link: '/bulletins/generate'
        }
      ],
      teacher: [
        ...baseActions,
        {
          title: 'Saisir des notes',
          description: 'Entrer les notes des élèves',
          icon: ClipboardList,
          color: 'green',
          link: '/grades'
        },
        {
          title: 'Mes bulletins',
          description: 'Voir les bulletins créés',
          icon: FileText,
          color: 'red',
          link: '/bulletins'
        }
      ],
      parent: [
        {
          title: 'Bulletins de mes enfants',
          description: 'Consulter les résultats',
          icon: FileText,
          color: 'blue',
          link: '/parent'
        },
        {
          title: 'Paiements',
          description: 'Gérer les frais scolaires',
          icon: DollarSign,
          color: 'green',
          link: '/payments'
        }
      ],
      student: [
        {
          title: 'Mes bulletins',
          description: 'Consulter mes résultats',
          icon: FileText,
          color: 'blue',
          link: '/parent'
        },
        {
          title: 'Mes statistiques',
          description: 'Voir ma progression',
          icon: TrendingUp,
          color: 'purple',
          link: '/statistics'
        }
      ]
    }

    return roleActions[user?.role] || baseActions
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {getGreeting()}, {user?.firstName} 👋
          </h1>
          <p className="text-gray-600">
            Bienvenue sur votre tableau de bord NovaBulletin
            {school && ` - ${school.name}`}
          </p>
        </div>
        <Link
          to="/settings"
          className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
        >
          <Settings className="h-4 w-4 mr-2" />
          Paramètres
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title="Élèves"
          value={stats.totalStudents}
          icon={Users}
          color="blue"
          trend={{ type: 'positive', value: '+12%', label: 'vs mois dernier' }}
          link="/students"
        />
        <StatsCard
          title="Enseignants"
          value={stats.totalTeachers}
          icon={GraduationCap}
          color="green"
          link="/students?filter=teachers"
        />
        <StatsCard
          title="Taux de réussite"
          value={`${stats.averageSuccessRate}%`}
          icon={TrendingUp}
          color="purple"
          trend={{ type: 'positive', value: '+5%', label: 'vs trimestre dernier' }}
          link="/statistics"
        />
        <StatsCard
          title="Paiements en attente"
          value={stats.pendingPayments}
          icon={AlertTriangle}
          color="red"
          subtitle="Nécessitent une attention"
          link="/payments"
        />
      </div>

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Actions Rapides
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {getQuickActions().map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm hover:border-gray-400 transition-colors group"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 rounded-lg p-3 bg-${action.color}-100`}>
                      <action.icon className={`h-6 w-6 text-${action.color}-600`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-primary-600">
                        {action.title}
                      </p>
                      <p className="text-sm text-gray-500">{action.description}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Activité Récente
            </h3>
            <div className="flow-root">
              <ul className="-mb-8">
                {stats.recentActivity.map((activity, index) => (
                  <li key={index}>
                    <div className="relative pb-8">
                      {index !== stats.recentActivity.length - 1 && (
                        <span
                          className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                          aria-hidden="true"
                        />
                      )}
                      <div className="relative flex space-x-3">
                        <div>
                          <span className={`h-8 w-8 rounded-full bg-${activity.color}-100 flex items-center justify-center ring-8 ring-white`}>
                            <activity.icon className={`h-4 w-4 text-${activity.color}-600`} />
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                          <div>
                            <p className="text-sm text-gray-700">
                              {activity.description}
                            </p>
                          </div>
                          <div className="text-right text-sm whitespace-nowrap text-gray-500">
                            <time>{activity.time}</time>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events / Calendar */}
      <div className="bg-white shadow rounded-lg">
        <div className="px-4 py-5 sm:p-6">
          <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4 flex items-center">
            <Calendar className="h-5 w-5 mr-2 text-primary-600" />
            Événements à venir
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-blue-100 rounded-lg p-2">
                  <Calendar className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Conseil de classe</p>
                  <p className="text-xs text-gray-500">Lundi 25 Novembre, 14h00</p>
                </div>
              </div>
              <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                Dans 4 jours
              </span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                <div className="bg-green-100 rounded-lg p-2">
                  <Award className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Remise des bulletins</p>
                  <p className="text-xs text-gray-500">Vendredi 29 Novembre, 10h00</p>
                </div>
              </div>
              <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">
                Dans 8 jours
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Important Alerts - Role-specific */}
      {user?.role === 'director' && stats.pendingPayments > 0 && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <AlertTriangle className="h-5 w-5 text-yellow-400" />
            </div>
            <div className="ml-3 flex-1">
              <h3 className="text-sm font-medium text-yellow-800">
                Actions requises
              </h3>
              <div className="mt-2 text-sm text-yellow-700">
                <ul className="list-disc list-inside space-y-1">
                  <li>{stats.pendingPayments} paiements en attente de validation</li>
                  <li>Bulletins du 2ème trimestre à publier</li>
                  <li>3 enseignants n'ont pas encore saisi leurs notes</li>
                </ul>
              </div>
              <div className="mt-4">
                <Link
                  to="/payments"
                  className="text-sm font-medium text-yellow-800 hover:text-yellow-900 flex items-center"
                >
                  Gérer les paiements
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {user?.role === 'teacher' && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <Bell className="h-5 w-5 text-blue-400" />
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Rappels
              </h3>
              <div className="mt-2 text-sm text-blue-700">
                <p>Date limite pour la saisie des notes : 30 Novembre 2025</p>
              </div>
              <div className="mt-4">
                <Link
                  to="/grades"
                  className="text-sm font-medium text-blue-800 hover:text-blue-900 flex items-center"
                >
                  Saisir les notes maintenant
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// StatsCard Component
const StatsCard = ({ title, value, icon: Icon, color, trend, subtitle, link }) => {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600',
    green: 'bg-green-100 text-green-600',
    purple: 'bg-purple-100 text-purple-600',
    red: 'bg-red-100 text-red-600',
    yellow: 'bg-yellow-100 text-yellow-600'
  }

  const CardContent = () => (
    <>
      <div className="flex items-center">
        <div className="flex-shrink-0">
          <div className={`rounded-md p-3 ${colorClasses[color]}`}>
            <Icon className="h-6 w-6" />
          </div>
        </div>
        <div className="ml-5 w-0 flex-1">
          <dl>
            <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
            <dd className="flex items-baseline">
              <div className="text-2xl font-semibold text-gray-900">{value}</div>
              {trend && (
                <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                  trend.type === 'positive' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {trend.value}
                </div>
              )}
            </dd>
            {(subtitle || trend?.label) && (
              <dd className="text-xs text-gray-500 mt-1">
                {subtitle || trend?.label}
              </dd>
            )}
          </dl>
        </div>
      </div>
    </>
  )

  if (link) {
    return (
      <Link to={link} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
        <div className="p-5">
          <CardContent />
        </div>
      </Link>
    )
  }

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <CardContent />
      </div>
    </div>
  )
}

export default DashboardPage