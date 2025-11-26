import apiClient from '../../../services/api/apiClient'

export const gradeService = {
  // Create single grade
  createGrade: async (gradeData) => {
    const response = await apiClient.post('/grades', gradeData)
    return response.data
  },

  // Bulk create grades
  createBulkGrades: async (gradesData) => {
    const response = await apiClient.post('/grades/bulk', gradesData)
    return response.data
  },

  // Get grades for student and trimester
  getStudentGrades: async (studentId, trimester) => {
    const response = await apiClient.get(`/grades/student/${studentId}/trimester/${trimester}`)
    return response.data
  },

  // Get grades for class, subject and trimester
  getClassGrades: async (classId, subjectId, trimester) => {
    const response = await apiClient.get(`/grades/class/${classId}/subject/${subjectId}/trimester/${trimester}`)
    return response.data
  },

  // Update grade
  updateGrade: async (gradeId, gradeData) => {
    const response = await apiClient.patch(`/grades/${gradeId}`, gradeData)
    return response.data
  },

  // Delete grade
  deleteGrade: async (gradeId) => {
    const response = await apiClient.delete(`/grades/${gradeId}`)
    return response.data
  },

  // Publish grade
  publishGrade: async (gradeId) => {
    const response = await apiClient.patch(`/grades/${gradeId}/publish`)
    return response.data
  }
}

export default gradeService