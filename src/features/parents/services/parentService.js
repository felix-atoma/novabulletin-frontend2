// features/parent/services/parentService.js
import apiClient from '../../../services/api/apiClient'
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints'

export const parentService = {
  /**
   * Get parent profile information
   */
  getParentInfo: async () => {
    const response = await apiClient.get(ENDPOINTS.PARENTS.ME)
    return response.data
  },

  /**
   * Get list of parent's children
   */
  getChildren: async () => {
    const response = await apiClient.get(ENDPOINTS.PARENTS.CHILDREN)
    return response.data
  },

  /**
   * Get bulletins for a specific student
   */
  getStudentBulletins: async (studentId) => {
    const url = buildUrl(ENDPOINTS.PARENTS.CHILD_BULLETINS, { studentId })
    const response = await apiClient.get(url)
    return response.data
  },

  /**
   * Get grades for a specific student and trimester
   */
  getStudentGrades: async (studentId, trimester) => {
    const url = buildUrl(ENDPOINTS.PARENTS.CHILD_GRADES, { studentId, trimester })
    const response = await apiClient.get(url)
    return response.data
  },

  /**
   * Download bulletin PDF
   */
  downloadBulletin: async (bulletinId) => {
    const response = await apiClient.get(`/parents/bulletins/${bulletinId}/download`, {
      responseType: 'blob'
    })
    return response
  },

  /**
   * Get payment status for a student
   */
  getPaymentStatus: async (studentId) => {
    const response = await apiClient.get(`/parents/payment-status/${studentId}`)
    return response.data
  },

  /**
   * Update parent profile
   */
  updateProfile: async (profileData) => {
    const response = await apiClient.put(ENDPOINTS.PARENTS.ME, profileData)
    return response.data
  }
}