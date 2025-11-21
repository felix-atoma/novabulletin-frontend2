import apiClient from '../../../services/api/apiClient'

export const studentService = {
  getAllStudents: async () => {
    const response = await apiClient.get('/students')
    return response.data
  },

  getStudentById: async (studentId) => {
    const response = await apiClient.get(`/students/${studentId}`)
    return response.data
  },

  createStudent: async (studentData) => {
    const response = await apiClient.post('/students', studentData)
    return response.data
  },

  updateStudent: async (studentId, studentData) => {
    const response = await apiClient.put(`/students/${studentId}`, studentData)
    return response.data
  },

  deleteStudent: async (studentId) => {
    const response = await apiClient.delete(`/students/${studentId}`)
    return response.data
  },

  getStudentsByLevel: async (level) => {
    const response = await apiClient.get(`/students/level/${level}`)
    return response.data
  },

  getStudentsByClass: async (classId) => {
    const response = await apiClient.get(`/students/class/${classId}`)
    return response.data
  },

  // Add other student-specific methods as needed
  enrollStudent: async (studentId, courseData) => {
    const response = await apiClient.post(`/students/${studentId}/enroll`, courseData)
    return response.data
  }
}