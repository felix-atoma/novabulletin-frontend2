import React, { useState, useEffect } from 'react'
import { Save, Printer, Download, X } from 'lucide-react'
import { gradeService } from '../../grades/services/gradeService'
import { subjectService } from '../../subjects/services/subjectService'
import { bulletinService } from '../services/bulletinService'

const BulletinForm = ({ 
  student = null, 
  trimester = '', 
  academicYear = '',
  onSave, 
  onCancel,
  loading = false
}) => {
  const [formData, setFormData] = useState({
    studentId: '',
    trimester: '',
    academicYear: academicYear,
    generalAppreciation: ''
  })
  const [grades, setGrades] = useState([])
  const [subjects, setSubjects] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [loadingData, setLoadingData] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (student && trimester) {
      setFormData(prev => ({
        ...prev,
        studentId: student._id,
        trimester: trimester,
        academicYear: academicYear
      }))
      loadStudentData()
    }
  }, [student, trimester, academicYear])

  const loadStudentData = async () => {
    if (!student || !trimester) return
    
    try {
      setLoadingData(true)
      setError('')

      // Load student grades for the selected trimester
      const gradesResponse = await gradeService.getStudentGrades(student._id, trimester)
      
      if (gradesResponse.success) {
        setGrades(gradesResponse.data.grades || [])
        setStatistics(gradesResponse.data.summary || null)
      }

      // Load available subjects
      const subjectsResponse = await subjectService.getAllSubjects()
      setSubjects(subjectsResponse.data || [])

    } catch (err) {
      setError('Erreur lors du chargement des données de l\'élève')
      console.error('Error loading student data:', err)
    } finally {
      setLoadingData(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!formData.generalAppreciation.trim()) {
      setError('Veuillez saisir une appréciation générale')
      return
    }

    try {
      setLoadingData(true)
      
      const bulletinPayload = {
        studentId: formData.studentId,
        trimester: formData.trimester,
        academicYear: formData.academicYear,
        generalAppreciation: formData.generalAppreciation.trim()
      }

      // Call the bulletin service to generate the bulletin
      const response = await bulletinService.generateBulletin(bulletinPayload)
      
      if (response.status === 'success') {
        if (onSave) {
          onSave(response.data.bulletin)
        }
      } else {
        setError(response.message || 'Erreur lors de la génération du bulletin')
      }
    } catch (err) {
      setError(err.message || 'Erreur lors de la génération du bulletin')
    } finally {
      setLoadingData(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExport = async () => {
    if (!student) return
    
    try {
      // This would generate and download the PDF
      // For now, we'll just show a message
      alert('Fonctionnalité d\'export PDF à implémenter')
    } catch (err) {
      setError('Erreur lors de l\'export du bulletin')
    }
  }

  const calculateAverage = () => {
    const validGrades = grades.filter(grade => grade.note && !isNaN(grade.note))
    if (validGrades.length === 0) return 0

    const total = validGrades.reduce((sum, grade) => {
      const coefficient = grade.coefficient || grade.subject?.coefficient || 1
      return sum + (parseFloat(grade.note) * coefficient)
    }, 0)

    const totalCoefficient = validGrades.reduce((sum, grade) => {
      const coefficient = grade.coefficient || grade.subject?.coefficient || 1
      return sum + coefficient
    }, 0)

    return totalCoefficient > 0 ? (total / totalCoefficient).toFixed(2) : 0
  }

  const getTrimesterLabel = (trimester) => {
    const labels = {
      'first': '1er Trimestre',
      'second': '2ème Trimestre', 
      'third': '3ème Trimestre'
    }
    return labels[trimester] || trimester
  }

  if (loadingData) {
    return (
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-2 text-gray-600">Chargement des données de l'élève...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Form Header */}
      <div className="bg-primary-600 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            Génération de Bulletin Scolaire
          </h2>
          <div className="flex space-x-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
            >
              <Printer className="h-4 w-4 mr-2" />
              Imprimer
            </button>
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-primary-600 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white"
            >
              <Download className="h-4 w-4 mr-2" />
              Exporter PDF
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <p className="text-red-800 text-sm">{error}</p>
          </div>
        )}

        {/* Student Information */}
        {student && (
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Informations de l'élève:</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <span className="font-medium">Nom complet:</span>
                <p className="text-gray-700">{student.firstName} {student.lastName}</p>
              </div>
              <div>
                <span className="font-medium">ID Élève:</span>
                <p className="text-gray-700">{student.studentId}</p>
              </div>
              <div>
                <span className="font-medium">Classe:</span>
                <p className="text-gray-700">{student.class?.name || 'Non assignée'}</p>
              </div>
              <div>
                <span className="font-medium">Trimestre:</span>
                <p className="text-gray-700">{getTrimesterLabel(trimester)}</p>
              </div>
              <div>
                <span className="font-medium">Année scolaire:</span>
                <p className="text-gray-700">{academicYear}</p>
              </div>
              <div>
                <span className="font-medium">Niveau:</span>
                <p className="text-gray-700 capitalize">{student.level}</p>
              </div>
            </div>
          </div>
        )}

        {/* Grades Summary */}
        <div className="border border-gray-200 rounded-lg overflow-hidden">
          <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
            <h3 className="text-lg font-medium text-gray-900">
              Résultats Scolaires - {getTrimesterLabel(trimester)}
            </h3>
          </div>
          
          {grades.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              Aucune note disponible pour ce trimestre
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Matière
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Note (/20)
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Coefficient
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Appréciation
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {grades.map((grade) => (
                      <tr key={grade._id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                          {grade.subject?.name || 'Matière non spécifiée'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {grade.note ? `${grade.note}/20` : '-'}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap text-sm text-gray-900">
                          {grade.coefficient || grade.subject?.coefficient || 1}
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-900">
                          {grade.appreciation || '-'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Statistics */}
              <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <p className="text-sm font-medium text-gray-700">Moyenne Générale</p>
                    <p className="text-2xl font-bold text-primary-600">
                      {calculateAverage()}/20
                    </p>
                  </div>
                  {statistics && (
                    <>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">Moyenne de Classe</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {statistics.classAverage}/20
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">Classement</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {statistics.ranking}/{statistics.totalStudents}
                        </p>
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-medium text-gray-700">Taux de Réussite</p>
                        <p className="text-lg font-semibold text-gray-900">
                          {statistics.successRate}%
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </>
          )}
        </div>

        {/* General Appreciation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Appréciation Générale *
          </label>
          <textarea
            required
            rows="6"
            value={formData.generalAppreciation}
            onChange={(e) => setFormData(prev => ({ ...prev, generalAppreciation: e.target.value }))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder="Commentaires généraux sur les résultats, le comportement et les progrès de l'élève..."
          />
          <p className="mt-1 text-xs text-gray-500">
            Cette appréciation sera visible par les parents et l'élève.
          </p>
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            disabled={loading || loadingData}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          >
            <X className="h-4 w-4 mr-2" />
            Annuler
          </button>
          <button
            type="submit"
            disabled={loading || loadingData || !formData.generalAppreciation.trim()}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50"
          >
            <Save className="h-4 w-4 mr-2" />
            {loading || loadingData ? 'Génération...' : 'Générer le bulletin'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default BulletinForm