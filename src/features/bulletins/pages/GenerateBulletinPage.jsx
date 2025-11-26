import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../../contexts/AuthContext'
import BulletinForm from '../components/BulletinForm'
import { studentService } from '../../students/services/studentService'
import { classService } from '../../class/services/classService'
import bulletinService from '../services/bulletinService'

const GenerateBulletinPage = () => {
  const navigate = useNavigate()
  const { user } = useAuth()
  const [showForm, setShowForm] = useState(false)
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [selectedTrimester, setSelectedTrimester] = useState('')
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({
    class: '',
    isActive: 'true'
  })

  useEffect(() => {
    loadClasses()
  }, [])

  useEffect(() => {
    if (user?.school) {
      loadStudents()
    }
  }, [filters, user])

  const loadStudents = async () => {
    try {
      setLoading(true)
      setError('')
      
      const params = {
        ...filters,
        page: 1,
        limit: 1000
      }

      const response = await studentService.getAllStudents(params)
      
      if (response.success) {
        setStudents(response.data || [])
      } else {
        setError(response.message || 'Erreur lors du chargement des élèves')
      }
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des élèves')
      console.error('Error loading students:', err)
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

  const handleSaveBulletin = async (bulletinData) => {
    try {
      setLoading(true)
      setError('')
      
      const bulletinPayload = {
        studentId: bulletinData.studentId,
        trimester: bulletinData.trimester,
        academicYear: bulletinData.academicYear,
        generalAppreciation: bulletinData.generalAppreciation,
        subjects: bulletinData.subjects,
        schoolId: user.school._id,
        classId: selectedStudent.class?._id
      }

      const response = await bulletinService.generateBulletin(bulletinPayload)
      
      if (response.success) {
        alert('Bulletin généré avec succès!')
        navigate('/bulletins')
      } else {
        setError(response.message || 'Erreur lors de la génération du bulletin')
      }
    } catch (err) {
      setError(err.message || 'Erreur lors de la génération du bulletin')
      console.error('Error generating bulletin:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setSelectedStudent(null)
    setSelectedTrimester('')
    setError('')
  }

  const handleQuickGenerate = () => {
    if (selectedStudent && selectedTrimester) {
      setShowForm(true)
    } else {
      alert('Veuillez sélectionner un élève et un trimestre')
    }
  }

  const trimesters = [
    { value: 'first', label: '1er Trimestre' },
    { value: 'second', label: '2ème Trimestre' },
    { value: 'third', label: '3ème Trimestre' }
  ]

  const getCurrentAcademicYear = () => {
    const currentYear = new Date().getFullYear()
    return `${currentYear}-${currentYear + 1}`
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          {showForm ? 'Générer un Bulletin' : 'Nouveau Bulletin'}
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          {showForm ? 'Remplissez les informations du bulletin' : 'Sélectionnez un élève et un trimestre'}
        </p>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <p className="text-red-800 text-sm">{error}</p>
        </div>
      )}

      {!showForm ? (
        <div className="bg-white shadow rounded-lg p-6">
          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-2 text-gray-600">Chargement des élèves...</p>
            </div>
          ) : (
            <>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Filtrer par classe
                </label>
                <select
                  value={filters.class}
                  onChange={(e) => setFilters(prev => ({ ...prev, class: e.target.value }))}
                  className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                >
                  <option value="">Toutes les classes</option>
                  {classes.map(classItem => (
                    <option key={classItem._id} value={classItem._id}>
                      {classItem.name} - {classItem.level}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700">Élève *</label>
                  <select
                    value={selectedStudent?._id || ''}
                    onChange={(e) => {
                      const student = students.find(s => s._id === e.target.value)
                      setSelectedStudent(student || null)
                    }}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  >
                    <option value="">Sélectionnez un élève</option>
                    {students.map(student => (
                      <option key={student._id} value={student._id}>
                        {student.firstName} {student.lastName} - {student.studentId} 
                        {student.class?.name && ` - ${student.class.name}`}
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-xs text-gray-500">
                    {students.length} élève(s) trouvé(s)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Trimestre *</label>
                  <select
                    value={selectedTrimester}
                    onChange={(e) => setSelectedTrimester(e.target.value)}
                    className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
                  >
                    <option value="">Sélectionnez un trimestre</option>
                    {trimesters.map(trimester => (
                      <option key={trimester.value} value={trimester.value}>
                        {trimester.label}
                      </option>
                    ))}
                  </select>
                </div>

                {selectedStudent && (
                  <div className="md:col-span-2 bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-medium text-blue-900">Élève sélectionné:</h4>
                    <p className="text-blue-700">
                      {selectedStudent.firstName} {selectedStudent.lastName} 
                      ({selectedStudent.studentId}) - {selectedStudent.class?.name || 'Classe non assignée'}
                    </p>
                  </div>
                )}

                <div className="md:col-span-2 flex justify-end space-x-4">
                  <button
                    onClick={() => navigate('/bulletins')}
                    className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Retour
                  </button>
                  <button
                    onClick={handleQuickGenerate}
                    disabled={!selectedStudent || !selectedTrimester || loading}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Commencer la saisie
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      ) : (
        <BulletinForm
          student={selectedStudent}
          trimester={selectedTrimester}
          academicYear={getCurrentAcademicYear()}
          onSave={handleSaveBulletin}
          onCancel={handleCancel}
          loading={loading}
        />
      )}
    </div>
  )
}

export default GenerateBulletinPage