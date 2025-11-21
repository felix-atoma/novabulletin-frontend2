import apiClient from '../../../services/api/apiClient'

export const gradeService = {
  getAllGrades: async () => {
    const response = await apiClient.get('/grades')
    return response.data
  },

  getGradeById: async (gradeId) => {
    const response = await apiClient.get(`/grades/${gradeId}`)
    return response.data
  },

  createGrade: async (gradeData) => {
    const response = await apiClient.post('/grades', gradeData)
    return response.data
  },

  updateGrade: async (gradeId, gradeData) => {
    const response = await apiClient.put(`/grades/${gradeId}`, gradeData)
    return response.data
  },

  deleteGrade: async (gradeId) => {
    const response = await apiClient.delete(`/grades/${gradeId}`)
    return response.data
  },

  getGradesByStudent: async (studentId, trimester) => {
    const response = await apiClient.get(`/grades/student/${studentId}/trimester/${trimester}`)
    return response.data
  },

  getGradesByClass: async (classId, subjectId, trimester) => {
    const response = await apiClient.get(`/grades/class/${classId}/subject/${subjectId}/trimester/${trimester}`)
    return response.data
  },

  getStudentAverage: async (studentId, trimester) => {
    const response = await apiClient.get(`/statistics/student/${studentId}/trimester/${trimester}`)
    return response.data
  },

  getClassAverages: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/class/${classId}/trimester/${trimester}`)
    return response.data
  },

  createBulkGrades: async (gradesData) => {
    const response = await apiClient.post('/grades/bulk', gradesData)
    return response.data
  }
}