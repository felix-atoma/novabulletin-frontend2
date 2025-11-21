import React, { useState, useEffect } from 'react'
import { useStudents } from '../../../hooks/useStudents'
import StudentList from '../components/StudentList'

const StudentsListPage = () => {
  const { students, loading, error } = useStudents()
  const [filteredStudents, setFilteredStudents] = useState([])

  useEffect(() => {
    if (students) {
      setFilteredStudents(students)
    }
  }, [students])

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Erreur lors du chargement des élèves
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Gestion des Élèves</h1>
        <p className="text-gray-600">
          Gérez les élèves de votre établissement
        </p>
      </div>

      <StudentList students={filteredStudents} loading={loading} />
    </div>
  )
}

export default StudentsListPage