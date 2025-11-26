import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Users, BookOpen, Edit, Trash2, Eye, User, Filter } from 'lucide-react'
import { classService } from '../services/classService'

const ClassesListPage = () => {
  const navigate = useNavigate()
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    level: '',
    series: '',
    isActive: 'true'
  })

  useEffect(() => {
    loadClasses()
  }, [filters])

  const loadClasses = async () => {
    try {
      setLoading(true)
      setError('')
      
      const params = {
        ...filters,
        page: 1,
        limit: 100
      }

      // Supprimer les filtres vides
      Object.keys(params).forEach(key => {
        if (params[key] === '' || params[key] === undefined) {
          delete params[key]
        }
      })

      const response = await classService.getAllClasses(params)
      
      if (response.status === 'success') {
        setClasses(response.data.classes || [])
      } else {
        setError(response.message || 'Erreur lors du chargement des classes')
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des classes')
      console.error('Error loading classes:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDeleteClass = async (classId) => {
    if (!window.confirm('Êtes-vous sûr de vouloir supprimer cette classe ?')) {
      return
    }

    try {
      await classService.deleteClass(classId)
      setError('')
      loadClasses() // Reload the list
    } catch (err) {
      setError(err.message || 'Erreur lors de la suppression de la classe')
    }
  }

  const filteredClasses = classes.filter(classItem => {
    const searchLower = searchTerm.toLowerCase()
    const className = classItem.name?.toLowerCase() || ''
    const level = classService.getLevelLabel(classItem.level).toLowerCase()
    const teacherName = classItem.teacher ? 
      `${classItem.teacher.firstName || ''} ${classItem.teacher.lastName || ''}`.toLowerCase() : ''
    
    return (
      className.includes(searchLower) ||
      level.includes(searchLower) ||
      teacherName.includes(searchLower)
    )
  })

  const levels = [
    { value: 'ps', label: 'Petite Section' },
    { value: 'ms', label: 'Moyenne Section' },
    { value: 'gs', label: 'Grande Section' },
    { value: 'cp', label: 'CP' },
    { value: 'ce1', label: 'CE1' },
    { value: 'ce2', label: 'CE2' },
    { value: 'cm1', label: 'CM1' },
    { value: 'cm2', label: 'CM2' },
    { value: '6e', label: '6ème' },
    { value: '5e', label: '5ème' },
    { value: '4e', label: '4ème' },
    { value: '3e', label: '3ème' },
    { value: '2nde', label: '2nde' },
    { value: '1ere', label: '1ère' },
    { value: 'terminale', label: 'Terminale' }
  ]

  const seriesOptions = [
    { value: 'A4', label: 'Série A4' },
    { value: 'D', label: 'Série D' },
    { value: 'C', label: 'Série C' },
    { value: 'E', label: 'Série E' },
    { value: 'F', label: 'Série F' },
    { value: 'A2', label: 'Série A2' }
  ]

  const getOccupancyColor = (occupancyRate) => {
    if (occupancyRate >= 90) return 'bg-red-100 text-red-800'
    if (occupancyRate >= 75) return 'bg-yellow-100 text-yellow-800'
    return 'bg-green-100 text-green-800'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Gestion des Classes</h1>
          <p className="mt-1 text-sm text-gray-500">
            Liste complète des classes de l'établissement
          </p>
        </div>
        <button
          onClick={() => navigate('/classes/create')}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
        >
          <Plus className="h-4 w-4 mr-2" />
          Nouvelle Classe
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Filters and Search */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="md:col-span-2">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <input
                type="text"
                placeholder="Rechercher une classe, niveau ou professeur..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-md w-full focus:ring-primary-500 focus:border-primary-500"
              />
            </div>
          </div>

          {/* Level Filter */}
          <div>
            <select
              value={filters.level}
              onChange={(e) => setFilters(prev => ({ ...prev, level: e.target.value }))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Tous les niveaux</option>
              {levels.map(level => (
                <option key={level.value} value={level.value}>
                  {level.label}
                </option>
              ))}
            </select>
          </div>

          {/* Series Filter */}
          <div>
            <select
              value={filters.series}
              onChange={(e) => setFilters(prev => ({ ...prev, series: e.target.value }))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Toutes les séries</option>
              {seriesOptions.map(series => (
                <option key={series.value} value={series.value}>
                  {series.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Active Filter */}
        <div className="mt-4 flex items-center space-x-4">
          <span className="text-sm text-gray-700">Statut:</span>
          <div className="flex space-x-2">
            {['true', 'false'].map(status => (
              <button
                key={status}
                onClick={() => setFilters(prev => ({ ...prev, isActive: status }))}
                className={`px-3 py-1 text-sm rounded-md ${
                  filters.isActive === status
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {status === 'true' ? 'Actives' : 'Inactives'}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Users className="h-8 w-8 text-blue-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total des classes</p>
              <p className="text-2xl font-bold text-gray-900">{classes.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <User className="h-8 w-8 text-green-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Classes actives</p>
              <p className="text-2xl font-bold text-gray-900">
                {classes.filter(c => c.isActive).length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <BookOpen className="h-8 w-8 text-purple-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Niveaux différents</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(classes.map(c => c.level)).size}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <div className="flex items-center">
            <Filter className="h-8 w-8 text-orange-600" />
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Séries différentes</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(classes.filter(c => c.series).map(c => c.series)).size}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? (
          <div className="col-span-full text-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-2 text-gray-600">Chargement des classes...</p>
          </div>
        ) : filteredClasses.length === 0 ? (
          <div className="col-span-full text-center py-8">
            <BookOpen className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">Aucune classe trouvée</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || filters.level || filters.series
                ? 'Aucune classe ne correspond aux critères de recherche.' 
                : 'Commencez par créer votre première classe.'}
            </p>
            {!searchTerm && !filters.level && !filters.series && (
              <button
                onClick={() => navigate('/classes/create')}
                className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
              >
                <Plus className="h-4 w-4 mr-2" />
                Créer une classe
              </button>
            )}
          </div>
        ) : (
          filteredClasses.map((classItem) => (
            <div key={classItem._id} className="bg-white shadow rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              {/* Class Header */}
              <div className="bg-primary-600 px-4 py-3">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{classItem.name}</h3>
                    <p className="text-primary-100 text-sm">
                      {classService.getLevelLabel(classItem.level)}
                      {classItem.series && ` • ${classService.getSeriesLabel(classItem.series)}`}
                    </p>
                  </div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      classItem.isActive
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {classItem.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>

              {/* Class Details */}
              <div className="p-4 space-y-3">
                {/* Teacher */}
                <div className="flex items-center space-x-2">
                  <User className="h-4 w-4 text-gray-400" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {classItem.teacher ? 
                        `${classItem.teacher.firstName} ${classItem.teacher.lastName}` : 
                        'Non assigné'
                      }
                    </p>
                    <p className="text-xs text-gray-500">Professeur principal</p>
                  </div>
                </div>

                {/* Capacity and Occupancy */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4 text-gray-400" />
                    <div>
                      <p className="text-sm text-gray-900">
                        {classItem.currentStudents || 0} / {classItem.capacity} élèves
                      </p>
                    </div>
                  </div>
                  {classItem.occupancyRate && (
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getOccupancyColor(classItem.occupancyRate)}`}>
                      {classItem.occupancyRate}% rempli
                    </span>
                  )}
                </div>

                {/* Subjects */}
                <div className="flex items-start space-x-2">
                  <BookOpen className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-900">
                      {classItem.subjects?.length || 0} matière(s)
                    </p>
                    {classItem.subjects && classItem.subjects.length > 0 && (
                      <p className="text-xs text-gray-500 truncate">
                        {classItem.subjects.slice(0, 3).map(s => s.name).join(', ')}
                        {classItem.subjects.length > 3 && '...'}
                      </p>
                    )}
                  </div>
                </div>

                {/* Academic Year */}
                <div className="text-xs text-gray-500">
                  Année scolaire: {classItem.academicYear}
                </div>
              </div>

              {/* Actions */}
              <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
                <div className="flex justify-between items-center">
                  <button
                    onClick={() => navigate(`/classes/${classItem._id}`)}
                    className="inline-flex items-center px-3 py-1.5 text-sm text-primary-600 hover:text-primary-700"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Voir
                  </button>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => navigate(`/classes/${classItem._id}/edit`)}
                      className="p-1 text-blue-600 hover:text-blue-700"
                      title="Modifier"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteClass(classItem._id)}
                      className="p-1 text-red-600 hover:text-red-700"
                      title="Supprimer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ClassesListPage