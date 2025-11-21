import apiClient from '../../../services/api/apiClient'

export const paymentService = {
  getAllPayments: async () => {
    const response = await apiClient.get('/payments/history')
    return response.data
  },

  getPaymentById: async (paymentId) => {
    const response = await apiClient.get(`/payments/${paymentId}`)
    return response.data
  },

  initiatePayment: async (paymentData) => {
    const response = await apiClient.post('/payments/initiate', paymentData)
    return response.data
  },

  verifyPayment: async (transactionId) => {
    const response = await apiClient.get(`/payments/verify/${transactionId}`)
    return response.data
  },

  getPaymentStatus: async (studentId) => {
    const response = await apiClient.get(`/payments/status/${studentId}`)
    return response.data
  },

  getOverduePayments: async () => {
    const response = await apiClient.get('/payments/overdue')
    return response.data
  },

  getPaymentStatistics: async () => {
    const response = await apiClient.get('/payments/school/stats')
    return response.data
  },

  markAsPaid: async (paymentId) => {
    const response = await apiClient.patch(`/payments/${paymentId}/paid`)
    return response.data
  },

  downloadReceipt: async (paymentId) => {
    const response = await apiClient.get(`/pdf/receipt/payment/${paymentId}`, {
      responseType: 'blob'
    })
    return response.data
  }
}