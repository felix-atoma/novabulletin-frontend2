import React, { createContext, useState, useContext, useEffect } from 'react'
import { paymentService } from '../features/payments/services/paymentService'

const PaymentContext = createContext()

export const usePayment = () => {
  const context = useContext(PaymentContext)
  if (!context) {
    throw new Error('usePayment must be used within a PaymentProvider')
  }
  return context
}

export const PaymentProvider = ({ children }) => {
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    loadPayments()
  }, [])

  const loadPayments = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await paymentService.getAllPayments()
      setPayments(response.data.payments || response.data)
    } catch (err) {
      setError(err.message || 'Erreur lors du chargement des paiements')
    } finally {
      setLoading(false)
    }
  }

  const markAsPaid = async (paymentId) => {
    try {
      const response = await paymentService.markAsPaid(paymentId)
      setPayments(prev => prev.map(payment => 
        payment._id === paymentId ? response.data.payment : payment
      ))
      return response.data
    } catch (err) {
      throw err
    }
  }

  const value = {
    payments,
    loading,
    error,
    refetch: loadPayments,
    markAsPaid
  }

  return (
    <PaymentContext.Provider value={value}>
      {children}
    </PaymentContext.Provider>
  )
}

export default PaymentContext