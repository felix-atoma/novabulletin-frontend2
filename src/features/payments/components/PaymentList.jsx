// src/components/payments/PaymentList.js
import React from 'react'
import { Download, CheckCircle, Clock, XCircle, Eye, DollarSign } from 'lucide-react'

const PaymentList = ({ 
  payments = [], 
  onViewDetails,
  onDownloadReceipt,
  onUpdateStatus,
  userRole = 'parent',
  loading = false 
}) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'failed':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-gray-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'failed':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'completed':
        return 'Payé'
      case 'pending':
        return 'En attente'
      case 'failed':
        return 'Échoué'
      case 'cancelled':
        return 'Annulé'
      default:
        return status
    }
  }

  const getPaymentMethodText = (method) => {
    switch (method) {
      case 'mobile_money':
        return 'Mobile Money'
      case 'cash':
        return 'Espèces'
      case 'bank_transfer':
        return 'Virement bancaire'
      default:
        return method
    }
  }

  const getProviderText = (provider) => {
    switch (provider) {
      case 'mtn':
        return 'MTN Mobile Money'
      case 'moov':
        return 'Moov Money'
      case 'vodafone':
        return 'Vodafone Cash'
      default:
        return provider
    }
  }

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount)
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-sm text-gray-500">Chargement des paiements...</span>
      </div>
    )
  }

  if (!payments || payments.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <div className="text-gray-400 mb-4">
          <DollarSign className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-sm font-medium text-gray-900">Aucun paiement</h3>
        <p className="mt-1 text-sm text-gray-500">
          Aucun paiement n'a été enregistré pour le moment.
        </p>
      </div>
    )
  }

  return (
    <div className="bg-white shadow rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID Transaction
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Élève
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Montant
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Méthode
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Trimestre
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {payments.map((payment) => (
              <tr key={payment._id} className="hover:bg-gray-50 transition-colors duration-150">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-mono text-gray-900 font-medium">
                    {payment.transactionId || payment._id}
                  </div>
                  {payment.phoneNumber && (
                    <div className="text-xs text-gray-500">
                      {payment.phoneNumber}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                      <span className="text-primary-800 text-xs font-medium">
                        {payment.student?.firstName?.[0] || ''}{payment.student?.lastName?.[0] || ''}
                      </span>
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {payment.student?.firstName} {payment.student?.lastName}
                      </div>
                      <div className="text-sm text-gray-500">
                        {payment.student?.studentId}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">
                    {formatCurrency(payment.amount)}
                  </div>
                  {payment.amountPaid !== payment.amount && (
                    <div className="text-xs text-gray-500">
                      Payé: {formatCurrency(payment.amountPaid)}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {getPaymentMethodText(payment.paymentMethod)}
                  </div>
                  {payment.mobileMoneyProvider && (
                    <div className="text-xs text-gray-500">
                      {getProviderText(payment.mobileMoneyProvider)}
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 capitalize">
                  {payment.trimester}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div>
                    {payment.paidDate ? (
                      <>
                        <div>Payé le: {new Date(payment.paidDate).toLocaleDateString('fr-FR')}</div>
                        <div className="text-xs">Échéance: {new Date(payment.dueDate).toLocaleDateString('fr-FR')}</div>
                      </>
                    ) : (
                      <div>Échéance: {new Date(payment.dueDate).toLocaleDateString('fr-FR')}</div>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(payment.status)}
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(payment.status)}`}>
                      {getStatusText(payment.status)}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => onViewDetails && onViewDetails(payment)}
                      className="text-primary-600 hover:text-primary-900 p-1 rounded hover:bg-primary-50 transition-colors"
                      title="Voir les détails"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    
                    {payment.status === 'completed' && (
                      <button 
                        onClick={() => onDownloadReceipt && onDownloadReceipt(payment._id)}
                        className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50 transition-colors"
                        title="Télécharger le reçu"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                    )}
                    
                    {(userRole === 'admin' || userRole === 'director') && payment.status !== 'completed' && (
                      <button
                        onClick={() => onUpdateStatus && onUpdateStatus(payment._id, { status: 'completed', amountPaid: payment.amount })}
                        className="text-green-600 hover:text-green-900 text-xs px-2 py-1 border border-green-300 rounded hover:bg-green-50 transition-colors"
                      >
                        Marquer payé
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default PaymentList