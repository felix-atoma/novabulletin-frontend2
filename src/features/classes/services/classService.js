import apiClient from '../../../services/api/apiClient'

export const classService = {
  getAllClasses: async () => {
    const response = await apiClient.get('/classes')
    return response.data
  },

  getClassById: async (classId) => {
    const response = await apiClient.get(`/classes/${classId}`)
    return response.data
  },

  createClass: async (classData) => {
    const response = await apiClient.post('/classes', classData)
    return response.data
  },

  updateClass: async (classId, classData) => {
    const response = await apiClient.put(`/classes/${classId}`, classData)
    return response.data
  },

  deleteClass: async (classId) => {
    const response = await apiClient.delete(`/classes/${classId}`)
    return response.data
  },

  getClassStudents: async (classId) => {
    const response = await apiClient.get(`/classes/${classId}/students`)
    return response.data
  },

  getClassSubjects: async (classId) => {
    const response = await apiClient.get(`/classes/${classId}/subjects`)
    return response.data
  },

  getClassStatistics: async (classId, trimester) => {
    const response = await apiClient.get(`/classes/${classId}/stats/${trimester}`)
    return response.data
  },

  addStudentToClass: async (classId, studentId) => {
    const response = await apiClient.post(`/classes/${classId}/students`, { studentId })
    return response.data
  },

  removeStudentFromClass: async (classId, studentId) => {
    const response = await apiClient.delete(`/classes/${classId}/students/${studentId}`)
    return response.data
  }
}