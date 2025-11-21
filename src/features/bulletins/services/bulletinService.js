import apiClient from '../../../services/api/apiClient'

export const bulletinService = {
  getAllBulletins: async () => {
    const response = await apiClient.get('/bulletins')
    return response.data
  },

  getBulletinById: async (bulletinId) => {
    const response = await apiClient.get(`/bulletins/${bulletinId}`)
    return response.data
  },

  getStudentBulletins: async (studentId) => {
    const response = await apiClient.get(`/bulletins/student/${studentId}`)
    return response.data
  },

  getClassBulletins: async (classId, trimester) => {
    const response = await apiClient.get(`/bulletins/class/${classId}/trimester/${trimester}`)
    return response.data
  },

  generateBulletin: async (bulletinData) => {
    const response = await apiClient.post('/bulletins', bulletinData)
    return response.data
  },

  publishBulletin: async (bulletinId) => {
    const response = await apiClient.post(`/bulletins/${bulletinId}/publish`)
    return response.data
  },

  downloadBulletinPDF: async (bulletinId) => {
    const response = await apiClient.get(`/pdf/bulletin/${bulletinId}`, {
      responseType: 'blob'
    })
    return response.data
  },

  previewBulletin: async (bulletinData) => {
    const response = await apiClient.post('/pdf/bulletin/preview', bulletinData, {
      responseType: 'blob'
    })
    return response.data
  }
}