import { useState, useEffect } from 'react'
import { paymentService } from '../features/payments/services/paymentService'

export const usePaymentStatus = (studentId) => {
  const [paymentStatus, setPaymentStatus] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (studentId) {
      checkPaymentStatus()
    }
  }, [studentId])

  const checkPaymentStatus = async () => {
    try {
      const response = await paymentService.getPaymentStatus(studentId)
      setPaymentStatus(response.data)
    } catch (error) {
      console.error('Erreur vérification paiement:', error)
    } finally {
      setLoading(false)
    }
  }

  const isPaymentCurrent = paymentStatus?.parentStatus === 'paid'

  return {
    paymentStatus,
    loading,
    isPaymentCurrent,
    refetch: checkPaymentStatus
  }
}