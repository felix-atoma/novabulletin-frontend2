// src/pages/PaymentPage.js
import React, { useState, useEffect } from 'react'
import { Search, Download, Plus, DollarSign, CheckCircle, XCircle, Clock, Users, Wallet, AlertCircle } from 'lucide-react'
import { usePayment } from '../../../contexts/PaymentContext'
import { useAuth } from '../../../contexts/AuthContext'
import PaymentList from '../components/PaymentList'
import PaymentForm from '../components/PaymentForm'
import PaymentStats from '../components/PaymentStats'

const PaymentPage = () => {
  const { user } = useAuth()
  const { 
    payments, 
    paymentStats, 
    overduePayments, 
    loading, 
    error, 
    updatePaymentStatus, 
    downloadReceipt,
    initiatePayment,
    verifyPayment 
  } = usePayment()
  
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [showPaymentForm, setShowPaymentForm] = useState(false)
  const [selectedPayment, setSelectedPayment] = useState(null)
  const [verificationLoading, setVerificationLoading] = useState(false)

  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.student?.firstName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.student?.lastName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.transactionId?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      payment.student?.studentId?.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = !filterStatus || payment.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const handleViewDetails = (payment) => {
    setSelectedPayment(payment)
    console.log('Payment details:', payment)
  }

  const handleDownloadReceipt = async (paymentId) => {
    try {
      await downloadReceipt(paymentId)
    } catch (err) {
      console.error('Error downloading receipt:', err)
      alert('Erreur lors du téléchargement du reçu')
    }
  }

  const handleUpdateStatus = async (paymentId, statusData) => {
    try {
      await updatePaymentStatus(paymentId, statusData)
      alert('Statut du paiement mis à jour avec succès')
    } catch (err) {
      console.error('Error updating payment status:', err)
      alert(err.response?.data?.message || 'Erreur lors de la mise à jour du statut')
    }
  }

  const handleInitiatePayment = async (paymentData) => {
    try {
      const response = await initiatePayment(paymentData)
      
      // If it's a mobile money payment, show verification option
      if (paymentData.paymentMethod === 'mobile_money' && response.data.paymentUrl) {
        window.open(response.data.paymentUrl, '_blank')
        alert(`Paiement initié! Vérifiez votre téléphone. Code USSD: ${response.data.ussdCode}`)
      } else {
        alert('Paiement enregistré avec succès!')
      }
      
      setShowPaymentForm(false)
    } catch (err) {
      console.error('Error initiating payment:', err)
      alert(err.response?.data?.message || 'Erreur lors de l\'initiation du paiement')
    }
  }

  const handleVerifyPayment = async (payment) => {
    if (!payment.transactionId) return
    
    setVerificationLoading(true)
    try {
      await verifyPayment(payment.transactionId)
      alert('Paiement vérifié avec succès!')
    } catch (err) {
      console.error('Error verifying payment:', err)
      alert('Erreur lors de la vérification du paiement')
    } finally {
      setVerificationLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-sm text-gray-500">Chargement des paiements...</span>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {user.role === 'parent' ? 'Mes Paiements' : 'Gestion des Paiements'}
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            {user.role === 'parent' 
              ? 'Suivi de vos paiements de scolarité'
              : 'Suivi et gestion des paiements de scolarité'
            }
          </p>
        </div>
        
        {user.role === 'parent' && (
          <button 
            onClick={() => setShowPaymentForm(true)}
            className="mt-4 sm:mt-0 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-primary-600 hover:bg-primary-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Nouveau paiement
          </button>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex">
            <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
            <div>
              <h3 className="text-sm font-medium text-red-800">Erreur</h3>
              <p className="text-sm text-red-700">{error}</p>
            </div>
          </div>
        </div>
      )}

      {/* Payment Statistics */}
      {(user.role === 'admin' || user.role === 'director') && paymentStats && (
        <PaymentStats stats={paymentStats} />
      )}

      {/* Overdue Payments Alert */}
      {(user.role === 'admin' || user.role === 'director') && overduePayments.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <div className="flex items-center">
            <Clock className="h-5 w-5 text-red-400 mr-2" />
            <h3 className="text-sm font-medium text-red-800">
              {overduePayments.length} paiement(s) en retard
            </h3>
          </div>
          <p className="mt-1 text-sm text-red-700">
            Des paiements ont dépassé leur date d'échéance.
          </p>
        </div>
      )}

      {/* No Payments Message for Parents */}
      {user.role === 'parent' && payments.length === 0 && !loading && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-center">
          <DollarSign className="h-12 w-12 text-blue-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-blue-800 mb-2">Aucun paiement</h3>
          <p className="text-blue-700">
            Vous n'avez effectué aucun paiement pour le moment.
          </p>
          <button 
            onClick={() => setShowPaymentForm(true)}
            className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700"
          >
            <Plus className="h-4 w-4 mr-2" />
            Effectuer un premier paiement
          </button>
        </div>
      )}

      {/* Filters and List (only show if there are payments) */}
      {payments.length > 0 && (
        <>
          {/* Filters */}
          <div className="bg-white shadow rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-2">
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-4 w-4 text-gray-400" />
                  </div>
                  <input
                    type="text"
                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
                    placeholder="Rechercher un élève ou ID transaction..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              >
                <option value="">Tous les statuts</option>
                <option value="completed">Payé</option>
                <option value="pending">En attente</option>
                <option value="failed">Échoué</option>
                <option value="cancelled">Annulé</option>
              </select>

              <div className="text-sm text-gray-500 flex items-center justify-end">
                {filteredPayments.length} paiement(s) trouvé(s)
              </div>
            </div>
          </div>

          {/* Payments List */}
          <PaymentList 
            payments={filteredPayments}
            onViewDetails={handleViewDetails}
            onDownloadReceipt={handleDownloadReceipt}
            onUpdateStatus={handleUpdateStatus}
            onVerifyPayment={handleVerifyPayment}
            userRole={user.role}
            loading={loading}
          />
        </>
      )}

      {/* Payment Form Modal */}
      {showPaymentForm && (
        <PaymentForm
          onClose={() => setShowPaymentForm(false)}
          onSubmit={handleInitiatePayment}
        />
      )}
    </div>
  )
}

export default PaymentPage