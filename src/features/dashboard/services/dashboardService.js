// src/services/api/dashboardService.js
import apiClient from '../../../services/api/apiClient';
import { ENDPOINTS } from '../../../services/api/endpoints';

export const dashboardService = {
  // Get dashboard statistics
  getDashboardStats: async () => {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.STATS);
    return response.data;
  },

  // Get recent activity
  getRecentActivity: async () => {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.ACTIVITY);
    return response.data;
  },

  // Get upcoming events
  getUpcomingEvents: async () => {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.EVENTS);
    return response.data;
  },

  // Get quick actions
  getQuickActions: async () => {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.QUICK_ACTIONS);
    return response.data;
  },

  // Get user dashboard data
  getUserDashboard: async () => {
    const response = await apiClient.get(ENDPOINTS.DASHBOARD.ME);
    return response.data;
  }
};

export default dashboardService;