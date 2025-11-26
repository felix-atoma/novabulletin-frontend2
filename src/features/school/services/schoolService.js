// src/services/api/schoolService.js
import apiClient from '../../../services/api/apiClient'

export const schoolService = {
  // Get current user's school
  getSchool: async () => {
    const response = await apiClient.get('/schools/me')
    return response.data
  },

  // Get all schools (admin only)
  getAllSchools: async () => {
    const response = await apiClient.get('/schools')
    return response.data
  },

  // Get school by ID
  getSchoolById: async (schoolId) => {
    const response = await apiClient.get(`/schools/${schoolId}`)
    return response.data
  },

  // Create school (admin only)
  createSchool: async (schoolData) => {
    const response = await apiClient.post('/schools', schoolData)
    return response.data
  },

  // Update school
  updateSchool: async (schoolId, schoolData) => {
    const response = await apiClient.patch(`/schools/${schoolId}`, schoolData)
    return response.data
  },

  // Delete school (admin only)
  deleteSchool: async (schoolId) => {
    const response = await apiClient.delete(`/schools/${schoolId}`)
    return response.data
  },

  // Get school statistics
  getSchoolStats: async () => {
    const response = await apiClient.get('/schools/stats')
    return response.data
  }
}

export default schoolService