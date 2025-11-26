// src/contexts/SchoolContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'
import { schoolService } from '../features/school/services/schoolService'
import { useAuth } from './AuthContext'

const SchoolContext = createContext()

export const useSchool = () => {
  const context = useContext(SchoolContext)
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider')
  }
  return context
}

export const SchoolProvider = ({ children }) => {
  const { user } = useAuth()
  const [school, setSchool] = useState(null)
  const [schools, setSchools] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (user) {
      loadSchoolData()
    }
  }, [user])

  const loadSchoolData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      if (user?.role === 'admin') {
        // Admin can see all schools
        const [schoolsResponse, statsResponse] = await Promise.all([
          schoolService.getAllSchools(),
          schoolService.getSchoolStats()
        ])
        setSchools(schoolsResponse.data.schools || [])
        setStats(statsResponse.data.stats)
      } else if (user?.role === 'director' || user?.role === 'teacher' || user?.role === 'parent') {
        // Other roles can only see their school
        const [schoolResponse, statsResponse] = await Promise.all([
          schoolService.getSchool(),
          schoolService.getSchoolStats()
        ])
        setSchool(schoolResponse.data.school)
        setStats(statsResponse.data.stats)
      }
    } catch (err) {
      console.error('Error loading school data:', err)
      // Don't show error for 403 (no permission) - it's normal for some roles
      if (err.response?.status !== 403) {
        setError(err.response?.data?.message || 'Erreur lors du chargement des données de l\'école')
      }
    } finally {
      setLoading(false)
    }
  }

  const createSchool = async (schoolData) => {
    try {
      const response = await schoolService.createSchool(schoolData)
      await loadSchoolData() // Refresh data
      return response
    } catch (err) {
      throw err
    }
  }

  const updateSchool = async (schoolId, schoolData) => {
    try {
      const response = await schoolService.updateSchool(schoolId, schoolData)
      await loadSchoolData() // Refresh data
      return response
    } catch (err) {
      throw err
    }
  }

  const deleteSchool = async (schoolId) => {
    try {
      await schoolService.deleteSchool(schoolId)
      await loadSchoolData() // Refresh data
    } catch (err) {
      throw err
    }
  }

  const value = {
    school,
    schools,
    stats,
    loading,
    error,
    refetch: loadSchoolData,
    createSchool,
    updateSchool,
    deleteSchool
  }

  return (
    <SchoolContext.Provider value={value}>
      {children}
    </SchoolContext.Provider>
  )
}

export default SchoolContext