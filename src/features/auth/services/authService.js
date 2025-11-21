// features/auth/services/authService.js
import apiClient from '../../../services/api/apiClient'

const authService = {
  login: async (credentials) => {
    const response = await apiClient.post('/auth/login', credentials)
    return response.data
  },

  register: async (userData) => {
    const response = await apiClient.post('/auth/register', userData)
    return response.data
  },

  getCurrentUser: async () => {
    const response = await apiClient.get('/auth/me')
    return response.data
  },

  logout: async () => {
    const response = await apiClient.post('/auth/logout')
    return response.data
  },

  forgotPassword: async (email) => {
    const response = await apiClient.post('/auth/forgot-password', { email })
    return response.data
  },

  resetPassword: async (token, newPassword) => {
    const response = await apiClient.post('/auth/reset-password', { token, newPassword })
    return response.data
  },

  updateProfile: async (userData) => {
    const response = await apiClient.put('/auth/profile', userData)
    return response.data
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await apiClient.put('/auth/change-password', {
      currentPassword,
      newPassword
    })
    return response.data
  },

  // Admin/Director functions
  getPendingRegistrations: async () => {
    const response = await apiClient.get('/auth/pending-registrations')
    return response.data
  },

  approveRegistration: async (userId, approvalData) => {
    const response = await apiClient.post(`/auth/approve-registration/${userId}`, approvalData)
    return response.data
  },

  rejectRegistration: async (userId, reason) => {
    const response = await apiClient.post(`/auth/reject-registration/${userId}`, { reason })
    return response.data
  }
}

export { authService }
export default authService