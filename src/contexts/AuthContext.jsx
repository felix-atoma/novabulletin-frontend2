// contexts/AuthContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'
import { authService } from '../features/auth/services/authService'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      setLoading(true)
      const token = localStorage.getItem('token')
      
      if (!token) {
        setLoading(false)
        return
      }

      const response = await authService.getCurrentUser()
      
      if (response.status === 'success' && response.data.user) {
        setUser(response.data.user)
      } else {
        localStorage.removeItem('token')
        setUser(null)
      }
    } catch (error) {
      console.error('Auth check failed:', error)
      localStorage.removeItem('token')
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData) => {
    try {
      setError(null)
      setLoading(true)
      
      // Clean data - remove undefined/empty values
      const cleanUserData = { ...userData }
      Object.keys(cleanUserData).forEach(key => {
        if (cleanUserData[key] === undefined || cleanUserData[key] === null || cleanUserData[key] === '') {
          delete cleanUserData[key]
        }
      })
      
      const response = await authService.register(cleanUserData)
      
      // Handle backend response structure
      if (response.status === 'success') {
        const user = response.data.user
        const token = response.token
        
        // Directors get immediate approval and token
        if (user.registrationStatus === 'approved' && token) {
          setUser(user)
          localStorage.setItem('token', token)
          return {
            success: true,
            user,
            token,
            requiresApproval: false,
            message: response.message
          }
        }
        
        // All other roles require approval
        return {
          success: true,
          requiresApproval: true,
          message: response.message || 'Votre compte est en attente d\'approbation par l\'administrateur.'
        }
      }
      
      throw new Error(response.message || 'Invalid response from server')
      
    } catch (error) {
      console.error('Registration error:', error)
      const errorMessage = error.response?.data?.message || 
                          error.response?.data?.error || 
                          error.message || 
                          'Erreur lors de la création du compte'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email, password) => {
    try {
      setError(null)
      setLoading(true)
      
      const response = await authService.login({ email, password })
      
      if (response.status === 'success') {
        const user = response.data.user
        const token = response.token
        
        if (user && token) {
          setUser(user)
          localStorage.setItem('token', token)
          return {
            success: true,
            user,
            token
          }
        }
      }
      
      throw new Error(response.message || 'Invalid response from server')
    } catch (error) {
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Erreur de connexion'
      setError(errorMessage)
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  // Check user roles and permissions
  const isAdmin = () => {
    return user && user.role === 'admin'
  }

  const isDirector = () => {
    return user && user.role === 'director'
  }

  const isTeacher = () => {
    return user && user.role === 'teacher'
  }

  const isStudent = () => {
    return user && user.role === 'student'
  }

  const isParent = () => {
    return user && user.role === 'parent'
  }

  const hasSchool = () => {
    return user && user.school
  }

  // Director/Admin functions for managing registrations
  const getPendingRegistrations = async () => {
    if (!isDirector() && !isAdmin()) {
      throw new Error('Accès non autorisé. Droits administrateur ou directeur requis.')
    }
    
    try {
      // Note: You'll need to implement this endpoint in your backend
      const response = await authService.getPendingRegistrations()
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors de la récupération des inscriptions en attente')
    }
  }

  const approveRegistration = async (userId, approvalData) => {
    if (!isDirector() && !isAdmin()) {
      throw new Error('Accès non autorisé. Droits administrateur ou directeur requis.')
    }
    
    try {
      // Note: You'll need to implement this endpoint in your backend
      const response = await authService.approveRegistration(userId, approvalData)
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors de l\'approbation')
    }
  }

  const rejectRegistration = async (userId, reason) => {
    if (!isDirector() && !isAdmin()) {
      throw new Error('Accès non autorisé. Droits administrateur ou directeur requis.')
    }
    
    try {
      // Note: You'll need to implement this endpoint in your backend
      const response = await authService.rejectRegistration(userId, { reason })
      return response.data
    } catch (error) {
      throw new Error(error.response?.data?.message || 'Erreur lors du rejet')
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setUser(null)
      localStorage.removeItem('token')
    }
  }

  const updateProfile = async (userData) => {
    try {
      setError(null)
      const response = await authService.updateProfile(userData)
      if (response.status === 'success') {
        setUser(response.data.user)
        return { success: true, user: response.data.user }
      }
      throw new Error(response.message || 'Failed to update profile')
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const changePassword = async (currentPassword, newPassword) => {
    try {
      setError(null)
      const response = await authService.changePassword(currentPassword, newPassword)
      if (response.status === 'success') {
        return { success: true, message: response.message }
      }
      throw new Error(response.message || 'Failed to change password')
    } catch (error) {
      const errorMessage = error.response?.data?.message || error.message
      setError(errorMessage)
      throw new Error(errorMessage)
    }
  }

  const clearError = () => {
    setError(null)
  }

  const value = {
    // State
    user,
    loading,
    error,
    
    // Auth functions
    login,
    register,
    logout,
    clearError,
    
    // Profile functions
    updateProfile,
    changePassword,
    
    // Role checks
    isAuthenticated: !!user,
    isAdmin: isAdmin(),
    isDirector: isDirector(),
    isTeacher: isTeacher(),
    isStudent: isStudent(),
    isParent: isParent(),
    hasSchool: hasSchool(),
    
    // Management functions (Director/Admin only)
    getPendingRegistrations,
    approveRegistration,
    rejectRegistration
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthContext