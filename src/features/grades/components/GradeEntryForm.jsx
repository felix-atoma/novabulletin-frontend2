import React, { useState, useEffect } from 'react'
import { useGrades } from '../../../hooks/useGrades'
import { gradeService } from '../services/gradeService'

const GradeEntryForm = ({ classId, subjectId, trimester }) => {
  const [students, setStudents] = useState([])
  const [grades, setGrades] = useState({})
  const [loading, setLoading] = useState(false)
  const [saved, setSaved] = useState(false)

  const { enterGrade } = useGrades()

  useEffect(() => {
    loadClassStudents()
  }, [classId])

  const loadClassStudents = async () => {
    try {
      const response = await gradeService.getClassStudents(classId)
      setStudents(response.data.students)
      
      // Charger les notes existantes
      const existingGrades = {}
      for (const student of response.data.students) {
        const gradeResponse = await gradeService.getStudentGrade(
          student._id, 
          subjectId, 
          trimester
        )
        if (gradeResponse.data.grade) {
          existingGrades[student._id] = gradeResponse.data.grade.scores.note
        }
      }
      setGrades(existingGrades)
    } catch (error) {
      console.error('Erreur chargement élèves:', error)
    }
  }

  const handleGradeChange = (studentId, value) => {
    const numericValue = value ? parseFloat(value) : null
    if (numericValue !== null && (numericValue < 0 || numericValue > 20)) {
      return // Validation côté client
    }
    
    setGrades(prev => ({
      ...prev,
      [studentId]: numericValue
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSaved(false)

    try {
      const gradeEntries = Object.entries(grades).map(([studentId, note]) => ({
        studentId,
        note: note || null
      }))

      await enterGrade.mutateAsync({
        classId,
        subjectId,
        trimester,
        grades: gradeEntries
      })

      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (error) {
      console.error('Erreur sauvegarde notes:', error)
    } finally {
      setLoading(false)
    }
  }

  const calculateClassAverage = () => {
    const validGrades = Object.values(grades).filter(grade => grade !== null && grade !== undefined)
    if (validGrades.length === 0) return 0
    
    const sum = validGrades.reduce((acc, grade) => acc + grade, 0)
    return (sum / validGrades.length).toFixed(2)
  }

  return (
    <div className="bg-white shadow rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
          Saisie des Notes
        </h3>
        
        <div className="mb-4 p-4 bg-blue-50 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-sm text-blue-700">
                <strong>Moyenne de la classe:</strong> {calculateClassAverage()}/20
              </p>
              <p className="text-sm text-blue-600">
                {Object.values(grades).filter(g => g !== null).length} notes saisies sur {students.length} élèves
              </p>
            </div>
            {saved && (
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                ✓ Notes sauvegardées
              </span>
            )}
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 md:rounded-lg">
            <table className="min-w-full divide-y divide-gray-300">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Élève
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Note /20
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Statut
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student._id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">
                        {student.firstName} {student.lastName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {student.studentId}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="number"
                        min="0"
                        max="20"
                        step="0.5"
                        className="w-20 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-primary-500 focus:border-primary-500"
                        value={grades[student._id] || ''}
                        onChange={(e) => handleGradeChange(student._id, e.target.value)}
                        placeholder="0-20"
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        grades[student._id] !== undefined && grades[student._id] !== null
                          ? 'bg-green-100 text-green-800'
                          : 'bg-gray-100 text-gray-800'
                      }`}>
                        {grades[student._id] !== undefined && grades[student._id] !== null
                          ? 'Saisie'
                          : 'En attente'
                        }
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Les notes doivent être comprises entre 0 et 20
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Sauvegarde...
                </>
              ) : (
                'Enregistrer les Notes'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default GradeEntryForm