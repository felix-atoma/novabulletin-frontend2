// src/components/payments/PaymentStats.js
import React from 'react'
import { DollarSign, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react'

const PaymentStats = ({ stats }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'currency',
      currency: 'XOF'
    }).format(amount)
  }

  const getStatusCount = (status) => {
    const statusData = stats.paymentsByStatus?.find(s => s._id === status)
    return statusData?.count || 0
  }

  const getStatusAmount = (status) => {
    const statusData = stats.paymentsByStatus?.find(s => s._id === status)
    return statusData?.totalAmount || 0
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <DollarSign className="h-6 w-6 text-green-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Revenu Total
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {formatCurrency(stats.overview?.totalRevenue || 0)}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <CheckCircle className="h-6 w-6 text-green-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Paiements Complétés
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {getStatusCount('completed')}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Clock className="h-6 w-6 text-yellow-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  En Attente
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {getStatusCount('pending')}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white overflow-hidden shadow rounded-lg">
        <div className="p-5">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <TrendingUp className="h-6 w-6 text-blue-500" />
            </div>
            <div className="ml-5 w-0 flex-1">
              <dl>
                <dt className="text-sm font-medium text-gray-500 truncate">
                  Moyenne Paiement
                </dt>
                <dd className="text-lg font-semibold text-gray-900">
                  {formatCurrency(stats.overview?.averagePayment || 0)}
                </dd>
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentStats