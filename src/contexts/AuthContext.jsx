import React, { createContext, useState, useContext, useEffect } from 'react';
import { authService } from '../features/auth/services/authService';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      if (token) {
        const response = await authService.getCurrentUser();
        if (response.status === 'success') {
          setUser(response.data.user);
        } else {
          localStorage.removeItem('token');
        }
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
      }
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      setError('');
      setLoading(true);
      localStorage.removeItem('token');

      const response = await authService.login({ email, password });

      if (response.status === 'success') {
        setUser(response.data.user);
        localStorage.setItem('token', response.token);
        return { success: true, user: response.data.user };
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur de connexion';
      setError(message);
      localStorage.removeItem('token');
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const register = async (userData) => {
    try {
      setError('');
      setLoading(true);
      localStorage.removeItem('token');

      // Frontend validation for directors
      if (userData.role === 'director') {
        if (!userData.schoolName?.trim()) {
          const message = 'Le nom de l\'école est obligatoire pour les directeurs';
          setError(message);
          return { success: false, error: message };
        }
        if (!userData.city?.trim()) {
          const message = 'La ville est obligatoire pour les directeurs';
          setError(message);
          return { success: false, error: message };
        }
        if (!userData.phone?.trim()) {
          const message = 'Le téléphone est obligatoire pour les directeurs';
          setError(message);
          return { success: false, error: message };
        }
        if (!userData.address?.trim()) {
          const message = 'L\'adresse est obligatoire pour les directeurs';
          setError(message);
          return { success: false, error: message };
        }
      }

      // Prepare data exactly as backend expects
      const submitData = {
        email: userData.email.trim(),
        password: userData.password,
        firstName: userData.firstName.trim(),
        lastName: userData.lastName.trim(),
        role: userData.role
      };

      // Add phone for all roles (optional for non-directors)
      if (userData.phone?.trim()) {
        submitData.phone = userData.phone.trim();
      }

      // Role-specific fields aligned with backend
      if (userData.role === 'director') {
        submitData.schoolName = userData.schoolName.trim();
        submitData.city = userData.city.trim();
        submitData.address = userData.address.trim();
        // Phone is already added above, and it's required for directors
        if (!submitData.phone) {
          const message = 'Le téléphone est obligatoire pour les directeurs';
          setError(message);
          return { success: false, error: message };
        }
      }

      if (userData.role === 'teacher') {
        if (userData.schoolId?.trim()) {
          submitData.schoolId = userData.schoolId.trim();
        }
        if (userData.teacherId?.trim()) {
          submitData.teacherId = userData.teacherId.trim();
        }
      }

      if (userData.role === 'student') {
        if (userData.schoolId?.trim()) {
          submitData.schoolId = userData.schoolId.trim();
        }
        if (userData.studentId?.trim()) {
          submitData.studentId = userData.studentId.trim();
        }
      }

      if (userData.role === 'parent') {
        if (userData.schoolId?.trim()) {
          submitData.schoolId = userData.schoolId.trim();
        }
        if (userData.address?.trim()) {
          submitData.address = userData.address.trim();
        }
      }

      console.log('🚀 Submitting to backend:', submitData);

      const response = await authService.register(submitData);

      if (response.status === 'success') {
        if (response.token) {
          // Auto-approved (director or parent)
          setUser(response.data.user);
          localStorage.setItem('token', response.token);
          return {
            success: true,
            user: response.data.user,
            requiresApproval: false
          };
        } else {
          // Requires approval (teacher/student without school)
          return {
            success: true,
            requiresApproval: true,
            message: response.message,
            user: response.data.user
          };
        }
      } else {
        throw new Error(response.message || 'Registration failed');
      }
    } catch (error) {
      const message = error.response?.data?.message || error.message || "Erreur d'inscription";
      setError(message);
      localStorage.removeItem('token');
      return { success: false, error: message };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      setUser(null);
      localStorage.removeItem('token');
    }
  };

  const clearError = () => setError('');

  const getPendingRegistrations = async () => {
    try {
      const response = await authService.getPendingRegistrations();
      return response;
    } catch (error) {
      console.error('Error fetching pending registrations:', error);
      throw error;
    }
  };

  const approveRegistration = async (userId, approvalData) => {
    try {
      const response = await authService.approveRegistration(userId, approvalData);
      return response;
    } catch (error) {
      console.error('Error approving registration:', error);
      throw error;
    }
  };

  const rejectRegistration = async (userId, reason) => {
    try {
      const response = await authService.rejectRegistration(userId, { reason });
      return response;
    } catch (error) {
      console.error('Error rejecting registration:', error);
      throw error;
    }
  };

  const hasRole = (role) => user?.role === role;
  const hasAnyRole = (roles) => roles.includes(user?.role);
  const isAdmin = () => hasAnyRole(['director', 'admin']);
  const isUserActive = () => user?.registrationStatus === 'approved' && user?.isActive;

  const value = {
    user,
    login,
    register,
    logout,
    error,
    clearError,
    loading,
    getPendingRegistrations,
    approveRegistration,
    rejectRegistration,
    hasRole,
    hasAnyRole,
    isAdmin,
    isUserActive
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export default AuthContext;