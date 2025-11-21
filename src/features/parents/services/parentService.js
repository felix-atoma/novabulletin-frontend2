import apiClient from '../../../services/api/apiClient'

export const parentService = {
  getParentInfo: async () => {
    const response = await apiClient.get('/parents/me')
    return response.data
  },

  getParentChildren: async () => {
    const response = await apiClient.get('/parents/children')
    return response.data
  },

  getChildBulletins: async (studentId) => {
    const response = await apiClient.get(`/parents/children/${studentId}/bulletins`)
    return response.data
  },

  getChildGrades: async (studentId, trimester) => {
    const response = await apiClient.get(`/students/${studentId}/grades/${trimester}`)
    return response.data
  },

  getChildAttendance: async (studentId) => {
    const response = await apiClient.get(`/students/${studentId}/attendance`)
    return response.data
  },

  contactTeacher: async (messageData) => {
    const response = await apiClient.post('/parents/contact-teacher', messageData)
    return response.data
  },

  updateParentProfile: async (profileData) => {
    const response = await apiClient.put('/parents/profile', profileData)
    return response.data
  }
}