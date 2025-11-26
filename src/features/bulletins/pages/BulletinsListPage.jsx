import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Download, Eye, Filter, Plus } from 'lucide-react'
import { useAuth } from '../../../contexts/AuthContext'
import bulletinService from '../services/bulletinService'
import { classService } from '../../../features/class/services/classService'

const BulletinsListPage = () => {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedClass, setSelectedClass] = useState('')
  const [selectedTrimester, setSelectedTrimester] = useState('')
  const [bulletins, setBulletins] = useState([])
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    loadBulletins()
    loadClasses()
  }, [selectedClass, selectedTrimester])

  const loadBulletins = async () => {
    try {
      setLoading(true)
      setError('')
      
      let response;
      
      if (selectedClass) {
        // Get bulletins for specific class
        response = await bulletinService.getClassBulletins(selectedClass, selectedTrimester || null)
      } else {
        // Get all bulletins
        response = await bulletinService.getAllBulletins()
      }
      
      if (response.success) {
        setBulletins(response.data || [])
      } else {
        setError(response.message || 'Erreur lors du chargement des bulletins')
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des bulletins')
      console.error('Error loading bulletins:', err)
    } finally {
      setLoading(false)
    }
  }

  const loadClasses = async () => {
    try {
      const response = await classService.getAllClasses()
      if (response.status === 'success') {
        setClasses(response.data.classes || [])
      }
    } catch (err) {
      console.error('Error loading classes:', err)
    }
  }

  const handleDownload = async (bulletinId, studentName) => {
    try {
      const blob = await bulletinService.downloadBulletinPDF(bulletinId)
      
      // Create a blob and download the PDF
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `bulletin-${studentName}-${new Date().toISOString().split('T')[0]}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      window.URL.revokeObjectURL(url)
    } catch (err) {
      console.error('Error downloading bulletin:', err)
      alert('Erreur lors du téléchargement du bulletin')
    }
  }

  const handleView = async (bulletinId) => {
    try {
      const response = await bulletinService.getBulletin(bulletinId)
      if (response.success) {
        // You can implement a modal or separate detail page here
        console.log('Bulletin details:', response.data)
        // For now, just show an alert with basic info
        const bulletin = response.data
        alert(`Bulletin de ${bulletin.student?.firstName} ${bulletin.student?.lastName}\nTrimestre: ${formatTrimester(bulletin.trimester)}\nMoyenne: ${getAverage(bulletin).toFixed(1)}/20`)
      }
    } catch (err) {
      console.error('Error viewing bulletin:', err)
      alert('Erreur lors du chargement du bulletin')
    }
  }

  const handleSearch = (e) => {
    if (e.key === 'Enter') {
      loadBulletins()
    }
  }

  const handleRefresh = () => {
    loadBulletins()
  }

  const filteredBulletins = bulletins.filter(bulletin =>
    !searchTerm || 
    bulletin.student?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bulletin.student?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bulletin.student?.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getAverage = (bulletin) => {
    if (bulletin.overallAverage !== undefined) return bulletin.overallAverage
    
    // Calculate average from subjects if not provided
    if (bulletin.subjects && bulletin.subjects.length > 0) {
      const total = bulletin.subjects.reduce((sum, subject) => sum + (subject.average || 0), 0)
      return total / bulletin.subjects.length
    }
    
    return 0
  }

  const formatTrimester = (trimester) => {
    const trimesterMap = {
      'first': '1er Trimestre',
      'second': '2ème Trimestre',
      'third': '3ème Trimestre'
    }
    return trimesterMap[trimester] || trimester
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Bulletins Scolaires</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gestion et consultation des bulletins
          </p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleRefresh}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
          >
            Actualiser
          </button>
          <Link
            to="/bulletins/generate"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nouveau bulletin
          </Link>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {/* Filters */}
      <div className="bg-white shadow rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2">
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="text"
                className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                placeholder="Rechercher un élève..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={handleSearch}
              />
            </div>
          </div>
          
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="">Toutes les classes</option>
            {classes.map(classItem => (
              <option key={classItem._id} value={classItem._id}>
                {classItem.name} - {classItem.level}
              </option>
            ))}
          </select>

          <select
            value={selectedTrimester}
            onChange={(e) => setSelectedTrimester(e.target.value)}
            className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
          >
            <option value="">Tous les trimestres</option>
            <option value="first">1er Trimestre</option>
            <option value="second">2ème Trimestre</option>
            <option value="third">3ème Trimestre</option>
          </select>
        </div>
      </div>

      {/* Bulletins Table */}
      <div className="bg-white shadow rounded-lg">
        <div className="overflow-hidden">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Chargement des bulletins...</p>
            </div>
          ) : (
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Élève
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Classe
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Trimestre
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Moyenne
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="relative px-6 py-3">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredBulletins.map((bulletin) => (
                  <tr key={bulletin._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {bulletin.student?.firstName} {bulletin.student?.lastName}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {bulletin.class?.name || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {formatTrimester(bulletin.trimester)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        getAverage(bulletin) >= 10 ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {getAverage(bulletin).toFixed(1)}/20
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(bulletin.createdAt).toLocaleDateString('fr-FR')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <div className="flex justify-end space-x-2">
                        <button 
                          onClick={() => handleView(bulletin._id)}
                          className="text-primary-600 hover:text-primary-900"
                          title="Voir le bulletin"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button 
                          onClick={() => handleDownload(bulletin._id, `${bulletin.student?.firstName}-${bulletin.student?.lastName}`)}
                          className="text-gray-600 hover:text-gray-900"
                          title="Télécharger le bulletin"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {!loading && filteredBulletins.length === 0 && (
            <div className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun bulletin trouvé</h3>
              <p className="mt-1 text-sm text-gray-500">
                {bulletins.length === 0 ? 'Aucun bulletin généré pour le moment.' : 'Essayez de modifier vos critères de recherche.'}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default BulletinsListPage