// features/admin/services/adminService.js
import apiClient from '../../../services/api/apiClient'

export const adminService = {
  getPendingUsers: async () => {
    const response = await apiClient.get('/admin/pending-users')
    return response.data
  },

  approveUser: async (userId) => {
    const response = await apiClient.put(`/admin/users/${userId}/approve`)
    return response.data
  },

  rejectUser: async (userId) => {
    const response = await apiClient.put(`/admin/users/${userId}/reject`)
    return response.data
  },

  getAllUsers: async () => {
    const response = await apiClient.get('/admin/users')
    return response.data
  },

  getUserById: async (userId) => {
    const response = await apiClient.get(`/admin/users/${userId}`)
    return response.data
  },

  updateUser: async (userId, userData) => {
    const response = await apiClient.put(`/admin/users/${userId}`, userData)
    return response.data
  },

  deleteUser: async (userId) => {
    const response = await apiClient.delete(`/admin/users/${userId}`)
    return response.data
  },

  // School management
  getSchools: async () => {
    const response = await apiClient.get('/admin/schools')
    return response.data
  },

  createSchool: async (schoolData) => {
    const response = await apiClient.post('/admin/schools', schoolData)
    return response.data
  },

  updateSchool: async (schoolId, schoolData) => {
    const response = await apiClient.put(`/admin/schools/${schoolId}`, schoolData)
    return response.data
  },

  deleteSchool: async (schoolId) => {
    const response = await apiClient.delete(`/admin/schools/${schoolId}`)
    return response.data
  }
}

export default adminService