import { useState, useEffect } from 'react'
import { subjectService } from '../features/subjects/services/subjectService'

export const useSubjects = () => {
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadSubjects()
  }, [])

  const loadSubjects = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await subjectService.getAllSubjects()
      setSubjects(response.data.subjects || response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des matières')
    } finally {
      setLoading(false)
    }
  }

  const createSubject = async (subjectData) => {
    try {
      const response = await subjectService.createSubject(subjectData)
      setSubjects(prev => [...prev, response.data.subject])
      return response.data
    } catch (err) {
      throw err
    }
  }

  const updateSubject = async (subjectId, subjectData) => {
    try {
      const response = await subjectService.updateSubject(subjectId, subjectData)
      setSubjects(prev => prev.map(subject => 
        subject._id === subjectId ? response.data.subject : subject
      ))
      return response.data
    } catch (err) {
      throw err
    }
  }

  const deleteSubject = async (subjectId) => {
    try {
      await subjectService.deleteSubject(subjectId)
      setSubjects(prev => prev.filter(subject => subject._id !== subjectId))
    } catch (err) {
      throw err
    }
  }

  const getSubjectById = (subjectId) => {
    return subjects.find(subject => subject._id === subjectId)
  }

  const getSubjectsByLevel = (level) => {
    return subjects.filter(subject => subject.levels?.includes(level) || subject.level === level)
  }

  return {
    subjects,
    loading,
    error,
    refetch: loadSubjects,
    createSubject,
    updateSubject,
    deleteSubject,
    getSubjectById,
    getSubjectsByLevel
  }
}