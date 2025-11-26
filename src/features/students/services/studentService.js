import apiClient from '../../../services/api/apiClient';
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints';

export const studentService = {
  // Get all students with filters
  getAllStudents: async (params = {}) => {
    const response = await apiClient.get(ENDPOINTS.STUDENTS.BASE, { 
      params: {
        page: params.page || 1,
        limit: params.limit || 10,
        class: params.class,
        level: params.level,
        isActive: params.isActive,
        ...params
      }
    });
    return response.data;
  },

  // Get student by ID
  getStudent: async (studentId) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id`, { id: studentId });
    const response = await apiClient.get(url);
    return response.data;
  },

  // Create student
  createStudent: async (studentData) => {
    const response = await apiClient.post(ENDPOINTS.STUDENTS.BASE, studentData);
    return response.data;
  },

  // Update student
  updateStudent: async (studentId, studentData) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id`, { id: studentId });
    const response = await apiClient.patch(url, studentData);
    return response.data;
  },

  // Delete student (soft delete)
  deleteStudent: async (studentId) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id`, { id: studentId });
    const response = await apiClient.delete(url);
    return response.data;
  },

  // Update student status
  updateStudentStatus: async (studentId, statusData) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id/status`, { id: studentId });
    const response = await apiClient.patch(url, statusData);
    return response.data;
  },

  // Get student grades
  getStudentGrades: async (studentId, trimester) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id/grades/:trimester`, { 
      id: studentId, 
      trimester 
    });
    const response = await apiClient.get(url);
    return response.data;
  },

  // Get student bulletins
  getStudentBulletins: async (studentId) => {
    if (!studentId || studentId === 'undefined') {
      throw new Error('Student ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/:id/bulletins`, { id: studentId });
    const response = await apiClient.get(url);
    return response.data;
  },

  // Get students by class
  getStudentsByClass: async (classId) => {
    if (!classId || classId === 'undefined') {
      throw new Error('Class ID is required');
    }
    const url = buildUrl(`${ENDPOINTS.STUDENTS.BASE}/class/:classId`, { classId });
    const response = await apiClient.get(url);
    return response.data;
  }
};

export default studentService;