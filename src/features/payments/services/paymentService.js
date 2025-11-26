// src/services/api/paymentService.js
import apiClient from '../../../services/api/apiClient'

export const paymentService = {
  // Get payment history (for parents)
  getPaymentHistory: async () => {
    const response = await apiClient.get('/payments/history')
    return response.data
  },

  // Get all payments (for admin/director)
  getAllPayments: async (filters = {}) => {
    const response = await apiClient.get('/payments', { params: filters })
    return response.data
  },

  // Get payment by ID
  getPaymentById: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}`)
    return response.data
  },

  // Initiate payment
  initiatePayment: async (paymentData) => {
    const response = await apiClient.post('/payments/initiate', paymentData)
    return response.data
  },

  // Verify payment
  verifyPayment: async (transactionId) => {
    const response = await apiClient.get(`/payments/verify/${transactionId}`)
    return response.data
  },

  // Get payment status for student
  getPaymentStatus: async (studentId) => {
    const response = await apiClient.get(`/payments/status/${studentId}`)
    return response.data
  },

  // Get overdue payments (admin/director only)
  getOverduePayments: async () => {
    const response = await apiClient.get('/payments/overdue')
    return response.data
  },

  // Get payment statistics (admin/director only)
  getPaymentStatistics: async () => {
    const response = await apiClient.get('/payments/school/stats')
    return response.data
  },

  // Update payment status (admin/director only)
  updatePaymentStatus: async (paymentId, statusData) => {
    const response = await apiClient.patch(`/payments/${paymentId}/status`, statusData)
    return response.data
  },

  // Generate receipt
  generateReceipt: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}/receipt`, {
      responseType: 'blob'
    })
    return response.data
  }
}

export default paymentService