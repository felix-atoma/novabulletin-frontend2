// hooks/usePaymentStatus.js
import { useState, useEffect } from 'react'
import { parentService } from '../features/parents/services/parentService'

export const usePaymentStatus = (studentId) => {
  const [paymentStatus, setPaymentStatus] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (studentId) {
      checkPaymentStatus()
    }
  }, [studentId])

  const checkPaymentStatus = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await parentService.getPaymentStatus(studentId)
      setPaymentStatus(response.data)
    } catch (err) {
      console.error('Erreur vérification paiement:', err)
      setError(err.response?.data?.message || 'Erreur lors de la vérification du paiement')
    } finally {
      setLoading(false)
    }
  }

  // Check if payment allows bulletin access
  const isPaymentCurrent = paymentStatus?.parentStatus === 'paid' || 
                           paymentStatus?.parentStatus === 'exempted'

  return {
    paymentStatus,
    loading,
    error,
    isPaymentCurrent,
    refetch: checkPaymentStatus
  }
}