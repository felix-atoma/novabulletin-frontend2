import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Edit, Users, BookOpen, User, BarChart3 } from 'lucide-react'
import { classService } from '../services/classService'
import { studentService } from '../../students/services/studentService'

const ClassDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [classData, setClassData] = useState(null)
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('students')

  const loadClassData = useCallback(async () => {
    if (!id) return
    
    try {
      setLoading(true)
      setError('')
      setClassData(null)
      setStudents([])

      const [classRes, studentsRes] = await Promise.all([
        classService.getClass(id),
        studentService.getStudentsByClass(id) // Updated to use studentService
      ])

      // Handle class data response
      if (classRes.status === 'success') {
        setClassData(classRes.data.class)
      } else {
        throw new Error(classRes.message || 'Failed to load class data')
      }

      // Handle students response
      if (studentsRes.status === 'success') {
        // Updated to handle different response structure from studentService
        setStudents(studentsRes.data.students || studentsRes.data || [])
      } else {
        console.warn('Failed to load students:', studentsRes.message)
        setStudents([])
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des données')
      console.error('Error loading class data:', err)
    } finally {
      setLoading(false)
    }
  }, [id])

  useEffect(() => {
    loadClassData()
  }, [loadClassData])

  const levels = {
    'ps': 'Petite Section',
    'ms': 'Moyenne Section', 
    'gs': 'Grande Section',
    'cp': 'CP',
    'ce1': 'CE1',
    'ce2': 'CE2',
    'cm1': 'CM1',
    'cm2': 'CM2',
    '6e': '6ème',
    '5e': '5ème',
    '4e': '4ème',
    '3e': '3ème',
    '2nde': '2nde',
    '1ere': '1ère',
    'terminale': 'Terminale'
  }

  // Add safe navigation for nested properties
  const teacherName = classData?.teacher 
    ? `${classData.teacher.firstName || ''} ${classData.teacher.lastName || ''}`.trim()
    : 'Non assigné'

  const subjectsCount = classData?.subjects?.length || 0
  const capacity = classData?.capacity || 0
  const academicYear = classData?.academicYear || 'Non spécifiée'
  const isActive = classData?.isActive ?? true

  // Function to handle adding a new student to this class
  const handleAddStudent = () => {
    navigate(`/students/add?classId=${id}`)
  }

  // Function to view student details
  const handleViewStudent = (studentId) => {
    navigate(`/students/${studentId}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Chargement des données de la classe...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="bg-red-50 border border-red-200 rounded-md p-4 max-w-md">
            <p className="text-red-800">{error}</p>
            <button
              onClick={() => navigate('/classes')}
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Retour à la liste
            </button>
            <button
              onClick={loadClassData}
              className="mt-2 ml-4 inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50"
            >
              Réessayer
            </button>
          </div>
        </div>
      </div>
    )
  }

  if (!classData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-600">Classe non trouvée</p>
          <button
            onClick={() => navigate('/classes')}
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Retour à la liste
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/classes')}
            className="p-2 hover:bg-gray-100 rounded-lg"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {classData.name || 'Classe sans nom'}
            </h1>
            <p className="text-sm text-gray-500">
              {levels[classData.level] || classData.level} • {students.length} élèves
            </p>
          </div>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={handleAddStudent}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <User className="h-4 w-4 mr-2" />
            Ajouter un élève
          </button>
          <button
            onClick={() => navigate(`/classes/${classData._id}/edit`)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
          >
            <Edit className="h-4 w-4 mr-2" />
            Modifier
          </button>
        </div>
      </div>

      {/* Class Info Card */}
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Informations de la Classe</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <BookOpen className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-500">Niveau</p>
                <p className="text-sm text-gray-900">{levels[classData.level] || classData.level}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <User className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-500">Professeur principal</p>
                <p className="text-sm text-gray-900">{teacherName}</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Users className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-500">Capacité</p>
                <p className="text-sm text-gray-900">{capacity} élèves</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <BarChart3 className="h-5 w-5 text-gray-400" />
              <div>
                <p className="text-sm font-medium text-gray-500">Matières</p>
                <p className="text-sm text-gray-900">{subjectsCount}</p>
              </div>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-medium text-gray-500">Année scolaire</p>
              <p className="text-sm text-gray-900">{academicYear}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">Statut</p>
              <span
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  isActive
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {isActive ? 'Active' : 'Inactive'}
              </span>
            </div>
          </div>

          {/* Subjects List */}
          {classData.subjects && classData.subjects.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-gray-500 mb-3">Matières enseignées</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {classData.subjects.map((subject) => (
                  <div key={subject._id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span className="text-sm text-gray-900">{subject.name}</span>
                    <span className="text-xs text-gray-500">Coef. {subject.coefficient || 1}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tabs for Students and Statistics */}
      <div className="bg-white shadow rounded-lg">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8 px-6">
            <button
              onClick={() => setActiveTab('students')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'students'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <Users className="h-4 w-4 mr-2 inline" />
              Élèves ({students.length})
            </button>
            <button
              onClick={() => setActiveTab('statistics')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'statistics'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <BarChart3 className="h-4 w-4 mr-2 inline" />
              Statistiques
            </button>
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'students' && (
            <div>
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Liste des élèves</h3>
                <button
                  onClick={handleAddStudent}
                  className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                >
                  <User className="h-4 w-4 mr-2" />
                  Ajouter un élève
                </button>
              </div>
              
              {students.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <Users className="mx-auto h-12 w-12 text-gray-400" />
                  <p className="mt-2">Aucun élève dans cette classe</p>
                  <button
                    onClick={handleAddStudent}
                    className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700"
                  >
                    <User className="h-4 w-4 mr-2" />
                    Ajouter le premier élève
                  </button>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Élève
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          ID
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Date de naissance
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Genre
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {students.map((student) => (
                        <tr key={student._id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              <div className="flex-shrink-0 h-10 w-10 bg-primary-100 rounded-full flex items-center justify-center">
                                <span className="text-primary-600 font-medium text-sm">
                                  {(student.firstName?.[0] || '') + (student.lastName?.[0] || '')}
                                </span>
                              </div>
                              <div className="ml-4">
                                <div className="text-sm font-medium text-gray-900">
                                  {student.firstName} {student.lastName}
                                </div>
                                <div className="text-sm text-gray-500">
                                  {student.email}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {student.studentId || 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                            {student.dateOfBirth ? new Date(student.dateOfBirth).toLocaleDateString('fr-FR') : 'N/A'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 capitalize">
                            {student.gender === 'male' ? 'Masculin' : student.gender === 'female' ? 'Féminin' : 'Non spécifié'}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button
                              onClick={() => handleViewStudent(student._id)}
                              className="text-primary-600 hover:text-primary-900"
                            >
                              Voir détails
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'statistics' && (
            <div className="text-center py-8 text-gray-500">
              <BarChart3 className="mx-auto h-12 w-12 text-gray-400" />
              <p className="mt-2">Les statistiques de la classe seront disponibles prochainement</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default ClassDetails