import api from '../../../services/api/apiClient'

export const subjectService = {
  // Get all subjects
  getAllSubjects: () => {
    return api.get('/subjects')
  },

  // Get subject by ID
  getSubjectById: (subjectId) => {
    return api.get(`/subjects/${subjectId}`)
  },

  // Create new subject
  createSubject: (subjectData) => {
    return api.post('/subjects', subjectData)
  },

  // Update subject
  updateSubject: (subjectId, subjectData) => {
    return api.put(`/subjects/${subjectId}`, subjectData)
  },

  // Delete subject
  deleteSubject: (subjectId) => {
    return api.delete(`/subjects/${subjectId}`)
  },

  // Get subjects by level
  getSubjectsByLevel: (level) => {
    return api.get(`/subjects/level/${level}`)
  },

  // Get teachers for a subject
  getSubjectTeachers: (subjectId) => {
    return api.get(`/subjects/${subjectId}/teachers`)
  }
}