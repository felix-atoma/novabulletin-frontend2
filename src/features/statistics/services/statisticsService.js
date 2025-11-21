import apiClient from '../../../services/api/apiClient'

export const statisticsService = {
  getStudentStatistics: async (studentId, trimester) => {
    const response = await apiClient.get(`/statistics/student/${studentId}/trimester/${trimester}`)
    return response.data
  },

  getClassStatistics: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/class/${classId}/trimester/${trimester}`)
    return response.data
  },

  getSubjectStatistics: async (subjectId, classId, trimester) => {
    const response = await apiClient.get(`/statistics/subject/${subjectId}/class/${classId}/trimester/${trimester}`)
    return response.data
  },

  getClassRanking: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/ranking/class/${classId}/trimester/${trimester}`)
    return response.data
  },

  getDashboardStatistics: async () => {
    const response = await apiClient.get('/statistics/dashboard')
    return response.data
  },

  getSchoolStatistics: async () => {
    const response = await apiClient.get('/schools/stats')
    return response.data
  }
}