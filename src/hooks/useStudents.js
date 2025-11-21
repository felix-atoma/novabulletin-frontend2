import { useState, useEffect } from 'react'
import { studentService } from '../features/students/services/studentService'

export const useStudents = () => {
  const [students, setStudents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadStudents()
  }, [])

  const loadStudents = async () => {
    try {
      setLoading(true)
      const response = await studentService.getAllStudents()
      setStudents(response.data.students)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des élèves')
    } finally {
      setLoading(false)
    }
  }

  const createStudent = async (studentData) => {
    try {
      const response = await studentService.createStudent(studentData)
      setStudents(prev => [...prev, response.data.student])
      return response.data
    } catch (err) {
      throw err
    }
  }

  return {
    students,
    loading,
    error,
    refetch: loadStudents,
    createStudent
  }
}