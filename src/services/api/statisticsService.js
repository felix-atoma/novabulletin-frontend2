// src/services/api/statisticsService.js
import apiClient from './apiClient';

export const statisticsService = {
  // Student statistics
  getStudentStatistics: async (studentId, trimester) => {
    const response = await apiClient.get(`/statistics/student/${studentId}/trimester/${trimester}`);
    return response.data;
  },

  // Class statistics
  getClassStatistics: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/class/${classId}/trimester/${trimester}`);
    return response.data;
  },

  // Subject statistics
  getSubjectStatistics: async (subjectId, classId, trimester) => {
    const response = await apiClient.get(`/statistics/subject/${subjectId}/class/${classId}/trimester/${trimester}`);
    return response.data;
  },

  // Class ranking
  getClassRanking: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/ranking/class/${classId}/trimester/${trimester}`);
    return response.data;
  },

  // School ranking
  getSchoolRanking: async (level, trimester) => {
    const response = await apiClient.get(`/statistics/ranking/school/${level}/trimester/${trimester}`);
    return response.data;
  },

  // Dashboard statistics
  getDashboardStatistics: async () => {
    const response = await apiClient.get('/statistics/dashboard');
    return response.data;
  },

  // Advanced school statistics
  getAdvancedSchoolStatistics: async () => {
    const response = await apiClient.get('/statistics/advanced/school');
    return response.data;
  },

  // Teacher statistics
  getTeacherStatistics: async (teacherId) => {
    const response = await apiClient.get(`/statistics/advanced/teacher/${teacherId}`);
    return response.data;
  },

  // Export class statistics
  exportClassStatistics: async (classId, trimester) => {
    const response = await apiClient.get(`/statistics/export/class/${classId}/trimester/${trimester}`);
    return response.data;
  }
};