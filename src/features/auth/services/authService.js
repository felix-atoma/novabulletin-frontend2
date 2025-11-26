import apiClient from '../../../services/api/apiClient';
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints';

export const authService = {
  // Authentication
  login: async (credentials) => {
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGIN, credentials);
    return response.data;
  },

  register: async (userData) => {
    const response = await apiClient.post(ENDPOINTS.AUTH.REGISTER, userData);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await apiClient.get(ENDPOINTS.AUTH.ME);
    return response.data;
  },

  logout: async () => {
    const response = await apiClient.post(ENDPOINTS.AUTH.LOGOUT);
    return response.data;
  },

  // Admin functions for registration management
  getPendingRegistrations: async () => {
    const response = await apiClient.get(ENDPOINTS.AUTH.PENDING_REGISTRATIONS);
    return response.data;
  },

  approveRegistration: async (userId, approvalData) => {
    const url = buildUrl(ENDPOINTS.AUTH.APPROVE_REGISTRATION, { userId });
    const response = await apiClient.post(url, approvalData);
    return response.data;
  },

  rejectRegistration: async (userId, reasonData) => {
    const url = buildUrl(ENDPOINTS.AUTH.REJECT_REGISTRATION, { userId });
    const response = await apiClient.post(url, reasonData);
    return response.data;
  },

  // Password management
  forgotPassword: async (email) => {
    const response = await apiClient.post(ENDPOINTS.AUTH.FORGOT_PASSWORD, { email });
    return response.data;
  },

  resetPassword: async (token, newPassword) => {
    const response = await apiClient.post(ENDPOINTS.AUTH.RESET_PASSWORD, { 
      token, 
      newPassword 
    });
    return response.data;
  },

  changePassword: async (currentPassword, newPassword) => {
    const response = await apiClient.put(ENDPOINTS.AUTH.CHANGE_PASSWORD, {
      currentPassword,
      newPassword
    });
    return response.data;
  },

  updateProfile: async (userData) => {
    const response = await apiClient.put(ENDPOINTS.AUTH.UPDATE_PROFILE, userData);
    return response.data;
  }
};

export default authService;