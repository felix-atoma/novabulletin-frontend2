// src/contexts/PaymentContext.js
import React, { createContext, useState, useContext, useEffect } from 'react'
import { paymentService } from '../features/payments/services/paymentService'
import { useAuth } from './AuthContext'

const PaymentContext = createContext()

export const usePayment = () => {
  const context = useContext(PaymentContext)
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider')
  }
  return context
}

export const PaymentProvider = ({ children }) => {
  const { user } = useAuth()
  const [payments, setPayments] = useState([])
  const [paymentStats, setPaymentStats] = useState(null)
  const [overduePayments, setOverduePayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (user) {
      loadPaymentData()
    }
  }, [user])

  const loadPaymentData = async () => {
    try {
      setLoading(true)
      setError(null)
      
      if (user?.role === 'parent') {
        // Load payment history for parents
        const historyResponse = await paymentService.getPaymentHistory()
        setPayments(historyResponse.data.payments || [])
      } else if (user?.role === 'admin' || user?.role === 'director') {
        // Load all payments and admin data
        const [allPaymentsResponse, statsResponse, overdueResponse] = await Promise.all([
          paymentService.getAllPayments(),
          paymentService.getPaymentStatistics(),
          paymentService.getOverduePayments()
        ])
        setPayments(allPaymentsResponse.data.payments || [])
        setPaymentStats(statsResponse.data.stats)
        setOverduePayments(overdueResponse.data.payments || [])
      } else {
        // For other roles (teacher, etc.), show empty state
        setPayments([])
      }
    } catch (err) {
      console.error('Error loading payment data:', err)
      // Don't show error for parents if no parent record exists yet
      if (user?.role === 'parent' && err.response?.status === 404) {
        setPayments([])
        setError(null)
      } else {
        setError(err.response?.data?.message || 'Erreur lors du chargement des paiements')
      }
    } finally {
      setLoading(false)
    }
  }

  const initiatePayment = async (paymentData) => {
    try {
      const response = await paymentService.initiatePayment(paymentData)
      await loadPaymentData() // Refresh data
      return response
    } catch (err) {
      throw err
    }
  }

  const verifyPayment = async (transactionId) => {
    try {
      const response = await paymentService.verifyPayment(transactionId)
      await loadPaymentData() // Refresh data
      return response
    } catch (err) {
      throw err
    }
  }

  const updatePaymentStatus = async (paymentId, statusData) => {
    try {
      const response = await paymentService.updatePaymentStatus(paymentId, statusData)
      await loadPaymentData() // Refresh data
      return response
    } catch (err) {
      throw err
    }
  }

  const downloadReceipt = async (paymentId) => {
    try {
      const blob = await paymentService.generateReceipt(paymentId)
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `recu-paiement-${paymentId}.pdf`
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)
    } catch (err) {
      throw err
    }
  }

  const value = {
    payments,
    paymentStats,
    overduePayments,
    loading,
    error,
    refetch: loadPaymentData,
    initiatePayment,
    verifyPayment,
    updatePaymentStatus,
    downloadReceipt
  }

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  )
}

export default PaymentContext