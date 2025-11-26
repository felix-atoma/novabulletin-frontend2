import React, { useState, useEffect } from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import { Download, Users, TrendingUp, Award, BookOpen, RefreshCw } from 'lucide-react';
import { statisticsService } from '../../services/api/statisticsService';
import { useAuth } from '../../contexts/AuthContext';

const StatisticsPage = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('trimester');
  const [selectedLevel, setSelectedLevel] = useState('all');
  const [activeView, setActiveView] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  
  const [dashboardStats, setDashboardStats] = useState(null);
  const [advancedStats, setAdvancedStats] = useState(null);

  useEffect(() => {
    fetchStatisticsData();
  }, [timeRange, selectedLevel]);

  const fetchStatisticsData = async () => {
    try {
      setLoading(true);
      setError('');

      const dashboardResponse = await statisticsService.getDashboardStatistics();
      setDashboardStats(dashboardResponse.data.stats);

      if (user.role === 'director' || user.role === 'admin') {
        const advancedResponse = await statisticsService.getAdvancedSchoolStatistics();
        setAdvancedStats(advancedResponse.data.stats);
      }

    } catch (error) {
      console.error('Error fetching statistics:', error);
      setError('Erreur lors du chargement des statistiques');
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    setRefreshing(true);
    await fetchStatisticsData();
    setRefreshing(false);
  };

  const downloadExport = (data) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `statistics-export-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getCurrentTrimester = () => {
    const month = new Date().getMonth();
    if (month >= 0 && month <= 3) return 'first';
    if (month >= 4 && month <= 7) return 'second';
    return 'third';
  };

  const exportReport = async () => {
    try {
      const exportData = {
        dashboardStats,
        advancedStats,
        exportDate: new Date().toISOString()
      };
      downloadExport(exportData);
    } catch (error) {
      console.error('Error exporting report:', error);
      alert('Erreur lors de l\'export du rapport');
    }
  };

  // Helper functions for level display
  const getLevelLabel = (level) => {
    const levels = {
      // Maternelle
      'ps': 'Petite Section',
      'ms': 'Moyenne Section', 
      'gs': 'Grande Section',
      // Primaire
      'cp': 'CP',
      'ce1': 'CE1',
      'ce2': 'CE2', 
      'cm1': 'CM1',
      'cm2': 'CM2',
      // Collège
      '6e': '6ème',
      '5e': '5ème',
      '4e': '4ème',
      '3e': '3ème',
      // Lycée général
      '2nde': 'Seconde',
      '1ere': 'Première',
      'terminale': 'Terminale',
      // Lycée technologique
      '2nde_tech': 'Seconde Techno',
      '1ere_tech': 'Première Techno',
      'terminale_tech': 'Terminale Techno',
      // Lycée professionnel
      '2nde_pro': 'Seconde Pro',
      '1ere_pro': 'Première Pro',
      'terminale_pro': 'Terminale Pro'
    };
    return levels[level] || level;
  };

  const getLevelGroup = (level) => {
    if (['ps', 'ms', 'gs'].includes(level)) return 'Maternelle';
    if (['cp', 'ce1', 'ce2', 'cm1', 'cm2'].includes(level)) return 'Primaire';
    if (['6e', '5e', '4e', '3e'].includes(level)) return 'Collège';
    if (['2nde', '1ere', 'terminale'].includes(level)) return 'Lycée Général';
    if (['2nde_tech', '1ere_tech', 'terminale_tech'].includes(level)) return 'Lycée Techno';
    if (['2nde_pro', '1ere_pro', 'terminale_pro'].includes(level)) return 'Lycée Pro';
    return 'Autre';
  };

  const transformStudentsByLevel = () => {
    if (!dashboardStats?.studentsByLevel) return [];
    
    return dashboardStats.studentsByLevel.map(level => ({
      name: getLevelLabel(level._id),
      group: getLevelGroup(level._id),
      students: level.count,
      level: level._id
    }));
  };

  const transformGradesByLevel = () => {
    if (!advancedStats?.gradesByLevel) return [];
    
    return advancedStats.gradesByLevel.map(level => ({
      name: getLevelLabel(level._id),
      group: getLevelGroup(level._id),
      average: Math.round(level.averageGrade * 10) / 10,
      level: level._id
    }));
  };

  const getLevelOptions = () => {
    const allLevels = [
      // Maternelle
      { value: 'ps', label: 'Petite Section', group: 'Maternelle' },
      { value: 'ms', label: 'Moyenne Section', group: 'Maternelle' },
      { value: 'gs', label: 'Grande Section', group: 'Maternelle' },
      // Primaire
      { value: 'cp', label: 'CP', group: 'Primaire' },
      { value: 'ce1', label: 'CE1', group: 'Primaire' },
      { value: 'ce2', label: 'CE2', group: 'Primaire' },
      { value: 'cm1', label: 'CM1', group: 'Primaire' },
      { value: 'cm2', label: 'CM2', group: 'Primaire' },
      // Collège
      { value: '6e', label: '6ème', group: 'Collège' },
      { value: '5e', label: '5ème', group: 'Collège' },
      { value: '4e', label: '4ème', group: 'Collège' },
      { value: '3e', label: '3ème', group: 'Collège' },
      // Lycée général
      { value: '2nde', label: 'Seconde', group: 'Lycée Général' },
      { value: '1ere', label: 'Première', group: 'Lycée Général' },
      { value: 'terminale', label: 'Terminale', group: 'Lycée Général' },
      // Lycée technologique
      { value: '2nde_tech', label: 'Seconde Techno', group: 'Lycée Techno' },
      { value: '1ere_tech', label: 'Première Techno', group: 'Lycée Techno' },
      { value: 'terminale_tech', label: 'Terminale Techno', group: 'Lycée Techno' },
      // Lycée professionnel
      { value: '2nde_pro', label: 'Seconde Pro', group: 'Lycée Pro' },
      { value: '1ere_pro', label: 'Première Pro', group: 'Lycée Pro' },
      { value: 'terminale_pro', label: 'Terminale Pro', group: 'Lycée Pro' }
    ];

    // Group by category for optgroup
    const grouped = {};
    allLevels.forEach(level => {
      if (!grouped[level.group]) {
        grouped[level.group] = [];
      }
      grouped[level.group].push(level);
    });

    return grouped;
  };

  const getStatsCards = () => {
    if (!dashboardStats) return [];

    const totalStudents = dashboardStats.totalStudents || 0;
    const totalClasses = dashboardStats.totalClasses || 0;
    const averageGrade = advancedStats?.gradesByLevel?.[0]?.averageGrade || 0;

    const successRate = advancedStats?.gradesDistribution ? 
      Math.round(((advancedStats.gradesDistribution[2]?.count || 0) + (advancedStats.gradesDistribution[3]?.count || 0)) / 
      advancedStats.gradesDistribution.reduce((sum, curr) => sum + curr.count, 0) * 100) : 0;

    return [
      {
        title: 'Moyenne Générale',
        value: `${Math.round(averageGrade * 10) / 10}/20`,
        change: '+2.3%',
        trend: 'up',
        icon: TrendingUp,
        color: 'text-green-600',
        bgColor: 'bg-green-50'
      },
      {
        title: 'Élèves Inscrits',
        value: totalStudents.toString(),
        change: '+5',
        trend: 'up',
        icon: Users,
        color: 'text-blue-600',
        bgColor: 'bg-blue-50'
      },
      {
        title: 'Taux de Réussite',
        value: `${successRate}%`,
        change: '+3%',
        trend: 'up',
        icon: Award,
        color: 'text-purple-600',
        bgColor: 'bg-purple-50'
      },
      {
        title: 'Classes Actives',
        value: totalClasses.toString(),
        change: '+0',
        trend: 'stable',
        icon: BookOpen,
        color: 'text-orange-600',
        bgColor: 'bg-orange-50'
      }
    ];
  };

  const levelOptions = getLevelOptions();
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des statistiques...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Statistiques Scolaires</h1>
          <p className="mt-1 text-sm text-gray-500">
            Analyse des performances de la maternelle à la terminale
          </p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="trimester">Ce trimestre</option>
            <option value="year">Cette année</option>
          </select>
          
          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value)}
            className="block w-full sm:w-auto pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="all">Tous les niveaux</option>
            {Object.entries(levelOptions).map(([group, levels]) => (
              <optgroup key={group} label={group}>
                {levels.map(level => (
                  <option key={level.value} value={level.value}>
                    {level.label}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>

          <button
            onClick={refreshData}
            disabled={refreshing}
            className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Actualiser
          </button>

          <button
            onClick={exportReport}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
          >
            <Download className="h-4 w-4 mr-2" />
            Exporter
          </button>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex">
            <span className="text-red-800 text-sm">{error}</span>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {getStatsCards().map((stat, index) => {
          const IconComponent = stat.icon;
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
          );
        })}
      </div>

      {/* Students Distribution by Level */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Répartition des Élèves par Niveau
        </h3>
        <div className="h-96">
          {transformStudentsByLevel().length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transformStudentsByLevel()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="students" 
                  fill="#3B82F6" 
                  name="Nombre d'élèves"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Aucune donnée de répartition disponible
            </div>
          )}
        </div>
      </div>

      {/* Performance by Level */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          Performance Moyenne par Niveau
        </h3>
        <div className="h-96">
          {transformGradesByLevel().length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={transformGradesByLevel()}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis 
                  dataKey="name" 
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis domain={[0, 20]} />
                <Tooltip />
                <Legend />
                <Bar 
                  dataKey="average" 
                  fill="#10B981" 
                  name="Moyenne/20"
                />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Aucune donnée de performance disponible
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatisticsPage;