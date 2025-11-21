import apiClient from '../../../services/api/apiClient'

export const schoolService = {
  getSchool: async () => {
    const response = await apiClient.get('/schools')
    return response.data
  },

  updateSchool: async (schoolData) => {
    const response = await apiClient.put('/schools', schoolData)
    return response.data
  },

  uploadLogo: async (logoFile) => {
    const formData = new FormData()
    formData.append('logo', logoFile)
    
    const response = await apiClient.post('/schools/logo', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  getStatistics: async () => {
    const response = await apiClient.get('/schools/stats')
    return response.data
  }
}