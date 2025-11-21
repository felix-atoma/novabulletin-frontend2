import React, { createContext, useState, useContext, useEffect } from 'react'
import { schoolService } from '../features/settings/services/schoolService'

const SchoolContext = createContext()

export const useSchool = () => {
  const context = useContext(SchoolContext)
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider')
  }
  return context
}

export const SchoolProvider = ({ children }) => {
  const [school, setSchool] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadSchoolData()
  }, [])

  const loadSchoolData = async () => {
    try {
      setLoading(true)
      setError(null)
      const schoolData = await schoolService.getSchool()
      setSchool(schoolData)
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des données de l\'école')
    } finally {
      setLoading(false)
    }
  }

  const updateSchool = async (schoolData) => {
    try {
      setError(null)
      const updatedSchool = await schoolService.updateSchool(schoolData)
      setSchool(updatedSchool)
      return updatedSchool
    } catch (err) {
      const errorMessage = err.message || 'Erreur lors de la mise à jour de l\'école'
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const clearError = () => {
    setError(null)
  }

  const value = {
    school,
    updateSchool,
    loading,
    error,
    clearError,
    refreshSchool: loadSchoolData
  }

  return (
    <SchoolContext.Provider value={value}>
      {children}
    </SchoolContext.Provider>
  )
}

export default SchoolContext