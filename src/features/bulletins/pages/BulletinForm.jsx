import React, { useState, useEffect } from 'react'
import { Save, Printer, Download, X } from 'lucide-react'

const BulletinForm = ({ 
  student = null, 
  trimester = '', 
  onSave, 
  onCancel,
  isEditing = false 
}) => {
  const [formData, setFormData] = useState({
    studentId: '',
    trimester: '',
    academicYear: '2023-2024',
    grades: [],
    appreciation: '',
    attendance: {
      present: 0,
      absent: 0,
      late: 0
    },
    classRank: '',
    totalStudents: ''
  })

  const subjects = [
    'Mathématiques',
    'Français',
    'Histoire-Géographie',
    'Sciences',
    'Anglais',
    'EPS',
    'Arts Plastiques',
    'Musique'
  ]

  const students = [
    { id: 1, name: 'Jean Dupont', class: '6ème A' },
    { id: 2, name: 'Marie Martin', class: '6ème A' },
    { id: 3, name: 'Pierre Lambert', class: '6ème B' },
  ]

  // Initialize form when student or trimester changes
  useEffect(() => {
    if (student) {
      setFormData(prev => ({
        ...prev,
        studentId: student.id,
        grades: subjects.map(subject => ({
          subject,
          grade: '',
          coefficient: 1,
          appreciation: ''
        }))
      }))
    }

    if (trimester) {
      setFormData(prev => ({
        ...prev,
        trimester
      }))
    }
  }, [student, trimester])

  const handleGradeChange = (index, field, value) => {
    const updatedGrades = [...formData.grades]
    updatedGrades[index] = {
      ...updatedGrades[index],
      [field]: value
    }
    setFormData(prev => ({
      ...prev,
      grades: updatedGrades
    }))
  }

  const handleAttendanceChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      attendance: {
        ...prev.attendance,
        [field]: parseInt(value) || 0
      }
    }))
  }

  const calculateAverage = () => {
    const validGrades = formData.grades.filter(grade => grade.grade && !isNaN(grade.grade))
    if (validGrades.length === 0) return 0

    const total = validGrades.reduce((sum, grade) => {
      return sum + (parseFloat(grade.grade) * (grade.coefficient || 1))
    }, 0)

    const totalCoefficient = validGrades.reduce((sum, grade) => {
      return sum + (grade.coefficient || 1)
    }, 0)

    return totalCoefficient > 0 ? (total / totalCoefficient).toFixed(2) : 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const average = calculateAverage()
    const bulletinData = {
      ...formData,
      average: parseFloat(average),
      generatedDate: new Date().toISOString()
    }
    
    if (onSave) {
      onSave(bulletinData)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleExport = () => {
    // Implement export functionality
    console.log('Exporting bulletin...', formData)
  }

  const selectedStudent = students.find(s => s.id === parseInt(formData.studentId))

  return (
    <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden">
      {/* Form Header */}
      <div className="bg-primary-600 text-white px-6 py-4">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-bold">
            {isEditing ? 'Modifier le Bulletin' : 'Nouveau Bulletin Scolaire'}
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
              Exporter
            </button>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-6">
        {/* Student and Trimester Selection */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Élève *
            </label>
            <select
              required
              value={formData.studentId}
              onChange={(e) => setFormData(prev => ({ ...prev, studentId: e.target.value }))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez un élève</option>
              {students.map(student => (
                <option key={student.id} value={student.id}>
                  {student.name} - {student.class}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Trimestre *
            </label>
            <select
              required
              value={formData.trimester}
              onChange={(e) => setFormData(prev => ({ ...prev, trimester: e.target.value }))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            >
              <option value="">Sélectionnez un trimestre</option>
              <option value="1er Trimestre">1er Trimestre</option>
              <option value="2ème Trimestre">2ème Trimestre</option>
              <option value="3ème Trimestre">3ème Trimestre</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Année Scolaire
            </label>
            <input
              type="text"
              value={formData.academicYear}
              onChange={(e) => setFormData(prev => ({ ...prev, academicYear: e.target.value }))}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
            />
          </div>
        </div>

        {/* Grades Table */}
        {selectedStudent && (
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <div className="bg-gray-50 px-4 py-3 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">
                Notes - {selectedStudent.name} ({selectedStudent.class})
              </h3>
            </div>
            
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
                {formData.grades.map((grade, index) => (
                  <tr key={grade.subject} className="hover:bg-gray-50">
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-gray-900">
                      {grade.subject}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input
                        type="number"
                        min="0"
                        max="20"
                        step="0.5"
                        value={grade.grade}
                        onChange={(e) => handleGradeChange(index, 'grade', e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <input
                        type="number"
                        min="1"
                        max="5"
                        value={grade.coefficient}
                        onChange={(e) => handleGradeChange(index, 'coefficient', e.target.value)}
                        className="w-20 px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <input
                        type="text"
                        value={grade.appreciation}
                        onChange={(e) => handleGradeChange(index, 'appreciation', e.target.value)}
                        placeholder="Commentaire..."
                        className="w-full px-2 py-1 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Average Display */}
            <div className="bg-gray-50 px-4 py-3 border-t border-gray-200">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">Moyenne Générale:</span>
                <span className="text-lg font-bold text-primary-600">
                  {calculateAverage()}/20
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Attendance and Ranking */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Présence</h4>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Présences
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.attendance.present}
                  onChange={(e) => handleAttendanceChange('present', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Absences
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.attendance.absent}
                  onChange={(e) => handleAttendanceChange('absent', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Retards
                </label>
                <input
                  type="number"
                  min="0"
                  value={formData.attendance.late}
                  onChange={(e) => handleAttendanceChange('late', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h4 className="text-lg font-medium text-gray-900 mb-4">Classement</h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rang dans la classe
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.classRank}
                  onChange={(e) => setFormData(prev => ({ ...prev, classRank: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Total élèves
                </label>
                <input
                  type="number"
                  min="1"
                  value={formData.totalStudents}
                  onChange={(e) => setFormData(prev => ({ ...prev, totalStudents: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* General Appreciation */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Appréciation Générale
          </label>
          <textarea
            rows="4"
            value={formData.appreciation}
            onChange={(e) => setFormData(prev => ({ ...prev, appreciation: e.target.value }))}
            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm"
            placeholder="Commentaires généraux sur les résultats et le comportement de l'élève..."
          />
        </div>

        {/* Form Actions */}
        <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
          <button
            type="button"
            onClick={onCancel}
            className="inline-flex items-center px-4 py-2 border border-gray-300 text-sm font-medium rounded-md shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <X className="h-4 w-4 mr-2" />
            Annuler
          </button>
          <button
            type="submit"
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
          >
            <Save className="h-4 w-4 mr-2" />
            {isEditing ? 'Mettre à jour' : 'Générer le bulletin'}
          </button>
        </div>
      </form>
    </div>
  )
}

export default BulletinForm