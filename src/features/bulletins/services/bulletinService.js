// src/services/api/bulletinService.js
import apiClient from '../../../services/api/apiClient';
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints';

export const bulletinService = {
  // Generate single bulletin
  generateBulletin: async (bulletinData) => {
    const response = await apiClient.post(ENDPOINTS.BULLETINS.GENERATE, bulletinData);
    return response.data;
  },

  // Generate bulk bulletins
  generateBulkBulletins: async (bulletinData) => {
    const response = await apiClient.post(`${ENDPOINTS.BULLETINS.BASE}/generate/bulk`, bulletinData);
    return response.data;
  },

  // Get all bulletins
  getAllBulletins: async () => {
    const response = await apiClient.get(ENDPOINTS.BULLETINS.BASE);
    return response.data;
  },

  // Get student bulletins
  getStudentBulletins: async (studentId) => {
    const url = buildUrl(ENDPOINTS.BULLETINS.STUDENT, { studentId });
    const response = await apiClient.get(url);
    return response.data;
  },

  // Get class bulletins
  getClassBulletins: async (classId, trimester = null) => {
    let url;
    if (trimester) {
      url = buildUrl(`${ENDPOINTS.BULLETINS.CLASS}/trimester/:trimester`, { classId, trimester });
    } else {
      url = buildUrl(ENDPOINTS.BULLETINS.CLASS, { classId });
    }
    const response = await apiClient.get(url);
    return response.data;
  },

  // Get specific bulletin
  getBulletin: async (bulletinId) => {
    const url = buildUrl(`${ENDPOINTS.BULLETINS.BASE}/:id`, { id: bulletinId });
    const response = await apiClient.get(url);
    return response.data;
  },

  // Update bulletin
  updateBulletin: async (bulletinId, bulletinData) => {
    const url = buildUrl(`${ENDPOINTS.BULLETINS.BASE}/:id`, { id: bulletinId });
    const response = await apiClient.patch(url, bulletinData);
    return response.data;
  },

  // Delete bulletin
  deleteBulletin: async (bulletinId) => {
    const url = buildUrl(`${ENDPOINTS.BULLETINS.BASE}/:id`, { id: bulletinId });
    const response = await apiClient.delete(url);
    return response.data;
  },

  // Publish bulletin
  publishBulletin: async (bulletinId) => {
    const url = buildUrl(`${ENDPOINTS.BULLETINS.BASE}/:id/publish`, { id: bulletinId });
    const response = await apiClient.patch(url);
    return response.data;
  },

  // Download bulletin PDF
  downloadBulletinPDF: async (bulletinId) => {
    const url = buildUrl(`${ENDPOINTS.BULLETINS.BASE}/:id/download`, { id: bulletinId });
    const response = await apiClient.post(url, {}, { responseType: 'blob' });
    return response.data;
  }
};

export default bulletinService;