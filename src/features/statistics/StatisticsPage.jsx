import React, { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line, AreaChart, Area
} from 'recharts'
import { Download, Filter, Users, TrendingUp, Award, BookOpen, Calendar, Eye } from 'lucide-react'

const StatisticsPage = () => {
  const [timeRange, setTimeRange] = useState('month')
  const [selectedClass, setSelectedClass] = useState('all')
  const [activeView, setActiveView] = useState('overview')

  // Mock data - replace with actual API data
  const gradeDistribution = [
    { range: '0-5', count: 2, percentage: 5 },
    { range: '6-10', count: 8, percentage: 20 },
    { range: '11-15', count: 25, percentage: 62.5 },
    { range: '16-20', count: 5, percentage: 12.5 }
  ]

  const classPerformance = [
    { name: '6ème A', average: 14.2, students: 25, improvement: 2.3 },
    { name: '6ème B', average: 13.8, students: 24, improvement: 1.8 },
    { name: '5ème A', average: 13.5, students: 26, improvement: 0.9 },
    { name: '5ème B', average: 14.0, students: 25, improvement: 2.1 },
    { name: '4ème A', average: 12.8, students: 27, improvement: -0.5 },
    { name: '4ème B', average: 13.2, students: 26, improvement: 0.7 }
  ]

  const subjectAverages = [
    { subject: 'Mathématiques', average: 14.5, trend: 'up', color: '#0088FE' },
    { subject: 'Français', average: 13.2, trend: 'stable', color: '#00C49F' },
    { subject: 'Histoire-Géo', average: 12.8, trend: 'up', color: '#FFBB28' },
    { subject: 'Sciences', average: 15.1, trend: 'up', color: '#FF8042' },
    { subject: 'Anglais', average: 13.9, trend: 'down', color: '#8884D8' },
    { subject: 'EPS', average: 16.2, trend: 'stable', color: '#82CA9D' }
  ]

  const monthlyTrend = [
    { month: 'Sep', average: 13.2, students: 150 },
    { month: 'Oct', average: 13.8, students: 152 },
    { month: 'Nov', average: 14.1, students: 153 },
    { month: 'Dec', average: 13.9, students: 151 },
    { month: 'Jan', average: 14.3, students: 153 },
    { month: 'Fév', average: 14.6, students: 155 }
  ]

  const attendanceData = [
    { month: 'Sep', present: 95, absent: 3, late: 2 },
    { month: 'Oct', present: 94, absent: 4, late: 2 },
    { month: 'Nov', present: 96, absent: 2, late: 2 },
    { month: 'Dec', present: 93, absent: 5, late: 2 },
    { month: 'Jan', present: 95, absent: 3, late: 2 },
    { month: 'Fév', present: 97, absent: 1, late: 2 }
  ]

  const topStudents = [
    { name: 'Marie Martin', class: '6ème A', average: 17.2, rank: 1 },
    { name: 'Jean Dupont', class: '6ème A', average: 16.8, rank: 2 },
    { name: 'Sophie Lambert', class: '5ème B', average: 16.5, rank: 3 },
    { name: 'Pierre Moreau', class: '4ème A', average: 16.3, rank: 4 },
    { name: 'Emma Bernard', class: '6ème B', average: 16.1, rank: 5 }
  ]

  const improvementAreas = [
    { subject: 'Mathématiques', improvement: 8.2, students: 45 },
    { subject: 'Histoire', improvement: 6.5, students: 38 },
    { subject: 'Sciences', improvement: 5.8, students: 42 },
    { subject: 'Français', improvement: 3.2, students: 35 },
    { subject: 'Anglais', improvement: 2.1, students: 28 }
  ]

  const statsCards = [
    {
      title: 'Moyenne Générale',
      value: '14.2/20',
      change: '+2.3%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      title: 'Élèves Actifs',
      value: '153',
      change: '+5',
      trend: 'up',
      icon: Users,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      title: 'Taux de Réussite',
      value: '87%',
      change: '+3%',
      trend: 'up',
      icon: Award,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      title: 'Taux de Présence',
      value: '95.2%',
      change: '+1.2%',
      trend: 'up',
      icon: Calendar,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ]

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D']

  const exportReport = () => {
    // Implement export functionality
    console.log('Exporting statistics report...')
    alert('Rapport exporté avec succès!')
  }

  const views = [
    { id: 'overview', name: 'Vue d\'ensemble' },
    { id: 'performance', name: 'Performance' },
    { id: 'attendance', name: 'Présence' },
    { id: 'analytics', name: 'Analyses détaillées' }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Statistiques</h1>
          <p className="mt-1 text-sm text-gray-500">
            Analyse des performances et résultats des élèves
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="week">Cette semaine</option>
            <option value="month">Ce mois</option>
            <option value="trimester">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
          
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="all">Toutes les classes</option>
            <option value="6A">6ème A</option>
            <option value="6B">6ème B</option>
            <option value="5A">5ème A</option>
            <option value="5B">5ème B</option>
          </select>

          <button
            onClick={exportReport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </button>
        </div>
      </div>

      {/* View Navigation */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            {views.map((view) => (
              <button
                key={view.id}
                onClick={() => setActiveView(view.id)}
                className={`${
                  activeView === view.id
                    ? 'border-primary-500 text-primary-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}
              >
                {view.name}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {statsCards.map((stat, index) => {
          const IconComponent = stat.icon
          return (
            <div key={index} className={`${stat.bgColor} overflow-hidden shadow rounded-lg`}>
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <IconComponent className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        {stat.title}
                      </dt>
                      <dd className="flex items-baseline">
                        <div className="text-2xl font-semibold text-gray-900">
                          {stat.value}
                        </div>
                        <div className={`ml-2 flex items-baseline text-sm font-semibold ${
                          stat.trend === 'up' ? 'text-green-600' : 
                          stat.trend === 'down' ? 'text-red-600' : 'text-gray-500'
                        }`}>
                          {stat.change}
                        </div>
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Main Content based on active view */}
      {activeView === 'overview' && (
        <div className="space-y-6">
          {/* Charts Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Grade Distribution */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Distribution des Notes
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={gradeDistribution}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="range" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="count" fill="#3B82F6" name="Nombre d'élèves" />
                    <Bar dataKey="percentage" fill="#10B981" name="Pourcentage" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Subject Averages */}
            <div className="bg-white shadow rounded-lg p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                Moyennes par Matière
              </h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={subjectAverages}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ subject, average }) => `${subject}: ${average}`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="average"
                    >
                      {subjectAverages.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Performance Trend */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Évolution des Performances
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area 
                    type="monotone" 
                    dataKey="average" 
                    stroke="#8B5CF6" 
                    fill="#8B5CF6" 
                    fillOpacity={0.3}
                    name="Moyenne générale"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="students" 
                    stroke="#10B981" 
                    name="Nombre d'élèves"
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeView === 'performance' && (
        <div className="space-y-6">
          {/* Class Performance */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Performance par Classe
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={classPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="average" fill="#10B981" name="Moyenne de classe" />
                  <Bar dataKey="improvement" fill="#3B82F6" name="Amélioration (%)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Top Students */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6 border-b border-gray-200">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Meilleurs Élèves
              </h3>
            </div>
            <div className="overflow-hidden">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Rang
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Élève
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Classe
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Moyenne
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {topStudents.map((student) => (
                    <tr key={student.rank} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-medium ${
                          student.rank === 1 ? 'bg-yellow-100 text-yellow-800' :
                          student.rank === 2 ? 'bg-gray-100 text-gray-800' :
                          student.rank === 3 ? 'bg-orange-100 text-orange-800' :
                          'bg-blue-100 text-blue-800'
                        }`}>
                          {student.rank}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {student.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {student.class}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          {student.average}/20
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeView === 'attendance' && (
        <div className="space-y-6">
          {/* Attendance Trend */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Tendance de Présence
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line 
                    type="monotone" 
                    dataKey="present" 
                    stroke="#10B981" 
                    name="Présence (%)"
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="absent" 
                    stroke="#EF4444" 
                    name="Absence (%)"
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="late" 
                    stroke="#F59E0B" 
                    name="Retard (%)"
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {activeView === 'analytics' && (
        <div className="space-y-6">
          {/* Improvement Areas */}
          <div className="bg-white shadow rounded-lg p-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              Domaines d'Amélioration
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={improvementAreas} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="subject" />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="improvement" fill="#3B82F6" name="Amélioration (%)" />
                  <Bar dataKey="students" fill="#10B981" name="Élèves concernés" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Detailed Statistics */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:px-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900">
                Statistiques Détaillées par Matière
              </h3>
            </div>
            <div className="border-t border-gray-200">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Matière
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Moyenne
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Évolution
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Meilleure Note
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Plus basse
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Écart-type
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {subjectAverages.map((subject, index) => (
                    <tr key={index}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {subject.subject}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {subject.average}/20
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          subject.trend === 'up' 
                            ? 'bg-green-100 text-green-800' 
                            : subject.trend === 'down' 
                            ? 'bg-red-100 text-red-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {subject.trend === 'up' ? '↑ Amélioration' : 
                           subject.trend === 'down' ? '↓ Baisse' : '→ Stable'}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        18.5/20
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        8.0/20
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        2.3
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default StatisticsPage