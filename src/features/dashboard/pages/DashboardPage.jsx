// src/features/dashboard/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useDashboard } from '../../../contexts/DashboardContext';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Users, 
  BookOpen, 
  GraduationCap, 
  TrendingUp,
  AlertTriangle,
  FileText,
  DollarSign,
  UserPlus,
  ClipboardList,
  BarChart3,
  Settings,
  Bell,
  ArrowRight,
  Clock,
  RefreshCw,
  Building,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Edit,
  Eye,
  Plus,
  Trash2,
  Search,
  Download,
  MoreVertical
} from 'lucide-react';

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const { dashboardData, loading, error, refreshDashboard } = useDashboard();
  const navigate = useNavigate();
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    if (user && user.registrationStatus !== 'approved') {
      navigate('/pending-approval');
      return;
    }

    if (user && !user.isActive) {
      logout();
      return;
    }
  }, [user, navigate, logout]);

  const refreshData = async () => {
    setRefreshing(true);
    await refreshDashboard();
    setRefreshing(false);
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Bonjour';
    if (hour < 18) return 'Bon après-midi';
    return 'Bonsoir';
  };

  const formatActivityTime = (time) => {
    // Handle both backend time formats
    if (time === 'Maintenant') return 'À l\'instant';
    if (time === '1 heure') return 'Il y a 1 heure';
    if (time === '30 minutes') return 'Il y a 30 minutes';
    if (time === '1 jour') return 'Hier';
    return time;
  };

  const getActivityIcon = (type) => {
    const icons = {
      system: Bell,
      registration: UserPlus,
      grade: ClipboardList,
      bulletin: FileText,
      payment: DollarSign,
      meeting: Users,
      academic: GraduationCap
    };
    return icons[type] || Bell;
  };

  const getActivityColor = (type) => {
    const colors = {
      system: 'blue',
      registration: 'yellow',
      grade: 'green',
      bulletin: 'purple',
      payment: 'red',
      meeting: 'blue',
      academic: 'green'
    };
    return colors[type] || 'blue';
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement du tableau de bord...</p>
        </div>
      </div>
    );
  }

  if (!user || user.registrationStatus !== 'approved') {
    return null;
  }

  return (
    <div className="space-y-6 p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center space-x-4">
            <h1 className="text-2xl font-bold text-gray-900">
              {getGreeting()}, {user?.firstName} 👋
            </h1>
            <button
              onClick={refreshData}
              disabled={refreshing}
              className="inline-flex items-center px-3 py-1 border border-gray-300 rounded-md text-sm text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 mr-1 ${refreshing ? 'animate-spin' : ''}`} />
              Actualiser
            </button>
          </div>
          <p className="text-gray-600">
            Bienvenue sur votre tableau de bord NovaBulletin
            {user.school && ` - ${user.school.name}`}
          </p>
          <p className="text-sm text-gray-500 capitalize">
            Rôle: {user.role}
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {user.role === 'admin' && (
            <Link
              to="/schools/create"
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
            >
              <Plus className="h-4 w-4 mr-2" />
              Nouvelle École
            </Link>
          )}
          {user.role === 'director' && (
            <Link
              to="/school/manage"
              className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <Building className="h-4 w-4 mr-2" />
              Gérer l'école
            </Link>
          )}
          <Link
            to="/settings"
            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
          >
            <Settings className="h-4 w-4 mr-2" />
            Paramètres
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <AlertTriangle className="h-5 w-5 text-red-400 mr-2" />
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Aperçu
          </button>
          {user.role === 'admin' && (
            <button
              onClick={() => setActiveTab('schools')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'schools'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Toutes les Écoles
            </button>
          )}
          {user.role !== 'admin' && (
            <button
              onClick={() => setActiveTab('school')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'school'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Mon École
            </button>
          )}
          {(user.role === 'director' || user.role === 'teacher') && (
            <button
              onClick={() => setActiveTab('statistics')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'statistics'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              Statistiques
            </button>
          )}
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <OverviewTab 
          user={user}
          dashboardData={dashboardData}
          formatActivityTime={formatActivityTime}
          getActivityIcon={getActivityIcon}
          getActivityColor={getActivityColor}
        />
      )}

      {activeTab === 'schools' && user.role === 'admin' && (
        <SchoolsManagementTab />
      )}

      {activeTab === 'school' && user.role !== 'admin' && (
        <SchoolTab user={user} />
      )}

      {activeTab === 'statistics' && (user.role === 'director' || user.role === 'teacher') && (
        <StatisticsTab 
          stats={dashboardData.stats}
          user={user}
        />
      )}
    </div>
  );
};

// Overview Tab Component
const OverviewTab = ({ user, dashboardData, formatActivityTime, getActivityIcon, getActivityColor }) => {
  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <StatsCard
          title={user.role === 'student' ? 'Ma moyenne' : 'Élèves'}
          value={user.role === 'student' ? `${dashboardData.stats.averageSuccessRate}%` : dashboardData.stats.totalStudents}
          icon={user.role === 'student' ? TrendingUp : Users}
          color="blue"
          subtitle={user.role === 'student' ? 'Moyenne générale' : 'Total des élèves'}
          link={user.role === 'student' ? '/student/grades' : '/students'}
        />
        
        <StatsCard
          title={user.role === 'teacher' ? 'Mes élèves' : 'Enseignants'}
          value={user.role === 'teacher' ? dashboardData.stats.totalStudents : dashboardData.stats.totalTeachers}
          icon={user.role === 'teacher' ? Users : GraduationCap}
          color="green"
          subtitle={user.role === 'teacher' ? 'Élèves dans mes classes' : "Total d'enseignants"}
          link={user.role === 'teacher' ? '/classes' : '/teachers'}
        />
        
        <StatsCard
          title={user.role === 'director' ? 'Taux de réussite' : 'Progression'}
          value={`${dashboardData.stats.averageSuccessRate}%`}
          icon={TrendingUp}
          color="purple"
          subtitle={user.role === 'director' ? 'Moyenne de l\'école' : 'Votre progression'}
          link="/statistics"
        />
        
        <StatsCard
          title={user.role === 'student' || user.role === 'parent' ? 'Paiements' : 'Paiements en attente'}
          value={dashboardData.stats.pendingPayments}
          icon={user.role === 'student' || user.role === 'parent' ? DollarSign : AlertTriangle}
          color={user.role === 'student' || user.role === 'parent' ? 'yellow' : 'red'}
          subtitle={user.role === 'student' || user.role === 'parent' ? 'À régulariser' : 'Nécessitent une attention'}
          link="/payments"
        />
      </div>

      {/* Quick Actions and Recent Activity */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Quick Actions */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Actions Rapides
              </h3>
              <span className="text-sm text-gray-500">
                {dashboardData.actions.length} actions
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {dashboardData.actions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="relative rounded-lg border border-gray-300 bg-white px-6 py-5 shadow-sm hover:border-gray-400 transition-colors group"
                >
                  <div className="flex items-start space-x-3">
                    <div className={`flex-shrink-0 rounded-lg p-3 ${getColorClass(action.color, 'bg')}`}>
                      {getIconComponent(action.icon) || <FileText className={`h-6 w-6 ${getColorClass(action.color, 'text')}`} />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600">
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
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Activité Récente
              </h3>
              <span className="text-sm text-gray-500">
                {dashboardData.activities.length} activités
              </span>
            </div>
            <div className="flow-root">
              <ul className="-mb-8">
                {dashboardData.activities.map((activity, index) => {
                  const ActivityIcon = getActivityIcon(activity.type);
                  const color = getActivityColor(activity.type);
                  
                  return (
                    <li key={index}>
                      <div className="relative pb-8">
                        {index !== dashboardData.activities.length - 1 && (
                          <span
                            className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-gray-200"
                            aria-hidden="true"
                          />
                        )}
                        <div className="relative flex space-x-3">
                          <div>
                            <span className={`h-8 w-8 rounded-full ${getColorClass(color, 'bg')} flex items-center justify-center ring-8 ring-white`}>
                              <ActivityIcon className={`h-4 w-4 ${getColorClass(color, 'text')}`} />
                            </span>
                          </div>
                          <div className="min-w-0 flex-1 pt-1.5 flex justify-between space-x-4">
                            <div>
                              <p className="text-sm text-gray-700">
                                {activity.description}
                              </p>
                              {activity.metadata && Object.keys(activity.metadata).length > 0 && (
                                <p className="text-xs text-gray-500 mt-1">
                                  {Object.entries(activity.metadata).map(([key, value]) => (
                                    <span key={key} className="mr-2">
                                      {key}: {value}
                                    </span>
                                  ))}
                                </p>
                              )}
                            </div>
                            <div className="text-right text-sm whitespace-nowrap text-gray-500 flex items-center">
                              <Clock className="h-4 w-4 mr-1" />
                              <time>{formatActivityTime(activity.time)}</time>
                            </div>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      {dashboardData.events.length > 0 && (
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Événements à venir
            </h3>
            <div className="space-y-3">
              {dashboardData.events.map((event, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${getColorClass(getActivityColor(event.type), 'bg')}`}></div>
                    <span className="font-medium text-gray-900">{event.title}</span>
                  </div>
                  <span className="text-sm text-gray-500">
                    {new Date(event.date).toLocaleDateString('fr-FR', {
                      day: 'numeric',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Role-Specific Alerts */}
      {user.role === 'director' && dashboardData.stats.pendingPayments > 0 && (
        <AlertCard
          type="warning"
          title="Actions requises"
          icon={AlertTriangle}
          actions={[
            { label: 'Gérer les inscriptions', link: '/admin/registrations' },
            { label: 'Voir les paiements', link: '/payments' }
          ]}
        >
          <ul className="list-disc list-inside space-y-1">
            <li>{dashboardData.stats.pendingPayments} paiements en attente de validation</li>
            <li>Bulletins du trimestre à publier</li>
            <li>Inscriptions en attente d'approbation</li>
          </ul>
        </AlertCard>
      )}

      {user.role === 'teacher' && (
        <AlertCard
          type="info"
          title="Rappels"
          icon={Bell}
          actions={[
            { label: 'Saisir les notes', link: '/grades' }
          ]}
        >
          <p>Date limite pour la saisie des notes : 30 Novembre 2024</p>
        </AlertCard>
      )}

      {user.role === 'student' && dashboardData.stats.pendingPayments > 0 && (
        <AlertCard
          type="warning"
          title="Paiement en attente"
          icon={AlertTriangle}
          actions={[
            { label: 'Régulariser maintenant', link: '/payments' }
          ]}
        >
          <p>Vous avez {dashboardData.stats.pendingPayments} paiement(s) en attente de régularisation.</p>
        </AlertCard>
      )}
    </div>
  );
};

// Helper Components (StatsCard, AlertCard, etc.)
const getColorClass = (color, type) => {
  const colors = {
    blue: { bg: 'bg-blue-100', text: 'text-blue-600' },
    green: { bg: 'bg-green-100', text: 'text-green-600' },
    purple: { bg: 'bg-purple-100', text: 'text-purple-600' },
    red: { bg: 'bg-red-100', text: 'text-red-600' },
    yellow: { bg: 'bg-yellow-100', text: 'text-yellow-600' },
    indigo: { bg: 'bg-indigo-100', text: 'text-indigo-600' }
  };
  return colors[color]?.[type] || colors.blue[type];
};

const getIconComponent = (iconName) => {
  const icons = {
    users: Users,
    'book-open': BookOpen,
    'graduation-cap': GraduationCap,
    'trending-up': TrendingUp,
    'alert-triangle': AlertTriangle,
    'file-text': FileText,
    'dollar-sign': DollarSign,
    'user-plus': UserPlus,
    'clipboard-list': ClipboardList,
    'bar-chart-3': BarChart3,
    bell: Bell,
    settings: Settings,
    building: Building
  };
  
  const IconComponent = icons[iconName];
  return IconComponent ? <IconComponent className={`h-6 w-6 ${getColorClass('blue', 'text')}`} /> : null;
};

const StatsCard = ({ title, value, icon: Icon, color, subtitle, link }) => {
  const CardContent = () => (
    <div className="flex items-center">
      <div className="flex-shrink-0">
        <div className={`rounded-md p-3 ${getColorClass(color, 'bg')}`}>
          <Icon className={`h-6 w-6 ${getColorClass(color, 'text')}`} />
        </div>
      </div>
      <div className="ml-5 w-0 flex-1">
        <dl>
          <dt className="text-sm font-medium text-gray-500 truncate">{title}</dt>
          <dd>
            <div className="text-2xl font-semibold text-gray-900">{value}</div>
          </dd>
          {subtitle && (
            <dd className="text-xs text-gray-500 mt-1">{subtitle}</dd>
          )}
        </dl>
      </div>
    </div>
  );

  if (link) {
    return (
      <Link to={link} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow">
        <div className="p-5">
          <CardContent />
        </div>
      </Link>
    );
  }

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <CardContent />
      </div>
    </div>
  );
};

const AlertCard = ({ type, title, icon: Icon, children, actions }) => {
  const typeClasses = {
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    success: 'bg-green-50 border-green-200 text-green-800'
  };

  const iconColors = {
    warning: 'text-yellow-400',
    info: 'text-blue-400',
    error: 'text-red-400',
    success: 'text-green-400'
  };

  return (
    <div className={`border rounded-lg p-4 ${typeClasses[type]}`}>
      <div className="flex">
        <div className="flex-shrink-0">
          <Icon className={`h-5 w-5 ${iconColors[type]}`} />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium">{title}</h3>
          <div className="mt-2 text-sm">{children}</div>
          {actions && actions.length > 0 && (
            <div className="mt-4 space-x-4">
              {actions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="text-sm font-medium hover:opacity-80 flex items-center"
                >
                  {action.label}
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Placeholder components for other tabs
const SchoolsManagementTab = () => (
  <div className="text-center py-12">
    <Building className="mx-auto h-12 w-12 text-gray-400" />
    <h3 className="mt-2 text-sm font-medium text-gray-900">Gestion des écoles</h3>
    <p className="mt-1 text-sm text-gray-500">Cette fonctionnalité sera disponible prochainement.</p>
  </div>
);

const SchoolTab = ({ user }) => (
  <div className="text-center py-12">
    <Building className="mx-auto h-12 w-12 text-gray-400" />
    <h3 className="mt-2 text-sm font-medium text-gray-900">Information de l'école</h3>
    <p className="mt-1 text-sm text-gray-500">Affichage des informations de {user.school?.name || 'votre école'}.</p>
  </div>
);

const StatisticsTab = ({ stats, user }) => (
  <div className="space-y-6">
    <h2 className="text-2xl font-bold text-gray-900">Statistiques</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-2xl font-bold text-blue-600">{stats.totalStudents}</div>
        <div className="text-sm text-gray-600">Élèves total</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-2xl font-bold text-green-600">{stats.averageSuccessRate}%</div>
        <div className="text-sm text-gray-600">Taux de réussite</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-2xl font-bold text-purple-600">{stats.totalTeachers}</div>
        <div className="text-sm text-gray-600">Enseignants</div>
      </div>
      <div className="bg-white p-4 rounded-lg shadow">
        <div className="text-2xl font-bold text-yellow-600">{stats.pendingPayments}</div>
        <div className="text-sm text-gray-600">Paiements en attente</div>
      </div>
    </div>
  </div>
);

export default DashboardPage;