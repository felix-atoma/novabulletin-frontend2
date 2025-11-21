import { useState, useEffect } from 'react'
import { classService } from '../features/classes/services/classService'

export const useClasses = () => {
  const [classes, setClasses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadClasses()
  }, [])

  const loadClasses = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await classService.getAllClasses()
      setClasses(response.data.classes || response.data)
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des classes')
    } finally {
      setLoading(false)
    }
  }

  const createClass = async (classData) => {
    try {
      const response = await classService.createClass(classData)
      setClasses(prev => [...prev, response.data.class])
      return response.data
    } catch (err) {
      throw err
    }
  }

  const updateClass = async (classId, classData) => {
    try {
      const response = await classService.updateClass(classId, classData)
      setClasses(prev => prev.map(cls => 
        cls._id === classId ? response.data.class : cls
      ))
      return response.data
    } catch (err) {
      throw err
    }
  }

  const deleteClass = async (classId) => {
    try {
      await classService.deleteClass(classId)
      setClasses(prev => prev.filter(cls => cls._id !== classId))
    } catch (err) {
      throw err
    }
  }

  const getClassById = (classId) => {
    return classes.find(cls => cls._id === classId)
  }

  return {
    classes,
    loading,
    error,
    refetch: loadClasses,
    createClass,
    updateClass,
    deleteClass,
    getClassById
  }
}