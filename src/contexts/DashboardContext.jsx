// src/contexts/DashboardContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import dashboardService from '../features/dashboard/services/dashboardService';

const DashboardContext = createContext();

export const useDashboard = () => {
  const context = useContext(DashboardContext);
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider');
  }
  return context;
};

export const DashboardProvider = ({ children }) => {
  const [dashboardData, setDashboardData] = useState({
    stats: {
      totalStudents: 0,
      totalTeachers: 0,
      averageSuccessRate: 0,
      pendingPayments: 0
    },
    activities: [],
    events: [],
    actions: []
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      // Fetch all dashboard data in parallel
      const [statsRes, activitiesRes, eventsRes, actionsRes] = await Promise.all([
        dashboardService.getDashboardStats(),
        dashboardService.getRecentActivity(),
        dashboardService.getUpcomingEvents(),
        dashboardService.getQuickActions()
      ]);

      setDashboardData({
        stats: statsRes.data,
        activities: activitiesRes.data,
        events: eventsRes.data,
        actions: actionsRes.data
      });
      
    } catch (err) {
      console.error('Error loading dashboard data:', err);
      setError(err.message);
      
      // Fallback to default data structure
      setDashboardData({
        stats: {
          totalStudents: 0,
          totalTeachers: 0,
          averageSuccessRate: 0,
          pendingPayments: 0
        },
        activities: [],
        events: [],
        actions: []
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const refreshDashboard = () => {
    loadDashboardData();
  };

  const value = {
    dashboardData,
    loading,
    error,
    refreshDashboard
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
};