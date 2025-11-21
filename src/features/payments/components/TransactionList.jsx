import React from 'react'
import { Download, CheckCircle, Clock, XCircle, Eye, MoreVertical } from 'lucide-react'

const TransactionList = ({ 
  transactions = [], 
  students = [], 
  classes = [], 
  onMarkAsPaid, 
  onViewDetails,
  loading = false 
}) => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-500" />
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />
      case 'overdue':
        return <XCircle className="h-4 w-4 text-red-500" />
      case 'cancelled':
        return <XCircle className="h-4 w-4 text-gray-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'overdue':
        return 'bg-red-100 text-red-800'
      case 'cancelled':
        return 'bg-gray-100 text-gray-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'paid':
        return 'Payé'
      case 'pending':
        return 'En attente'
      case 'overdue':
        return 'En retard'
      case 'cancelled':
        return 'Annulé'
      default:
        return status
    }
  }

  const getTransactionType = (type) => {
    switch (type) {
      case 'tuition':
        return 'Scolarité'
      case 'activity':
        return 'Activité'
      case 'material':
        return 'Matériel'
      case 'transport':
        return 'Transport'
      case 'other':
        return 'Autre'
      default:
        return type
    }
  }

  const getTransactionTypeColor = (type) => {
    switch (type) {
      case 'tuition':
        return 'bg-blue-100 text-blue-800'
      case 'activity':
        return 'bg-purple-100 text-purple-800'
      case 'material':
        return 'bg-orange-100 text-orange-800'
      case 'transport':
        return 'bg-cyan-100 text-cyan-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600"></div>
        <span className="ml-2 text-sm text-gray-500">Chargement des transactions...</span>
      </div>
    )
  }

  if (!transactions || transactions.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-lg shadow">
        <div className="text-gray-400 mb-4">
          <CheckCircle className="h-12 w-12 mx-auto" />
        </div>
        <h3 className="text-sm font-medium text-gray-900">Aucune transaction</h3>
        <p className="mt-1 text-sm text-gray-500">
          Aucune transaction n'a été enregistrée pour le moment.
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
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Description
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Montant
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
            {transactions.map((transaction) => {
              const student = students.find(s => s._id === transaction.studentId)
              const classInfo = classes.find(c => c._id === transaction.classId)
              
              return (
                <tr key={transaction._id} className="hover:bg-gray-50 transition-colors duration-150">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono text-gray-900 font-medium">
                      {transaction.transactionId || transaction._id}
                    </div>
                    {transaction.receiptNumber && (
                      <div className="text-xs text-gray-500">
                        Reçu: {transaction.receiptNumber}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-8 w-8 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-800 text-xs font-medium">
                          {student ? (student.firstName?.[0] || '') + (student.lastName?.[0] || '') : '??'}
                        </span>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {student ? `${student.firstName || ''} ${student.lastName || ''}` : 'Élève inconnu'}
                        </div>
                        <div className="text-sm text-gray-500">
                          {classInfo?.name || 'Classe non assignée'}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getTransactionTypeColor(transaction.type)}`}>
                      {getTransactionType(transaction.type)}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900 max-w-xs">
                      {transaction.description || 'Aucune description'}
                    </div>
                    {transaction.comment && (
                      <div className="text-xs text-gray-500 mt-1">
                        {transaction.comment}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      €{transaction.amount?.toFixed(2) || '0.00'}
                    </div>
                    {transaction.paidAmount && transaction.paidAmount !== transaction.amount && (
                      <div className="text-xs text-gray-500">
                        Payé: €{transaction.paidAmount?.toFixed(2)}
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <div>
                      {transaction.dueDate && (
                        <div>Échéance: {new Date(transaction.dueDate).toLocaleDateString('fr-FR')}</div>
                      )}
                      {transaction.paidDate && (
                        <div className="text-green-600">
                          Payé le: {new Date(transaction.paidDate).toLocaleDateString('fr-FR')}
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(transaction.status)}
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(transaction.status)}`}>
                        {getStatusText(transaction.status)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => onViewDetails && onViewDetails(transaction)}
                        className="text-primary-600 hover:text-primary-900 p-1 rounded hover:bg-primary-50 transition-colors"
                        title="Voir les détails"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      
                      {transaction.status === 'paid' && transaction.receiptNumber && (
                        <button 
                          className="text-gray-600 hover:text-gray-900 p-1 rounded hover:bg-gray-50 transition-colors"
                          title="Télécharger le reçu"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                      )}
                      
                      {transaction.status !== 'paid' && (
                        <button
                          onClick={() => onMarkAsPaid && onMarkAsPaid(transaction._id)}
                          className="text-green-600 hover:text-green-900 text-xs px-2 py-1 border border-green-300 rounded hover:bg-green-50 transition-colors"
                        >
                          Marquer payé
                        </button>
                      )}
                      
                      <button className="text-gray-400 hover:text-gray-600 p-1 rounded hover:bg-gray-50 transition-colors">
                        <MoreVertical className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default TransactionList