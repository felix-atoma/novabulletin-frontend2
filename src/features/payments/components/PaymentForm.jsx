// src/components/payments/PaymentForm.js
import React, { useState, useEffect } from 'react'
import { 
  X, 
  DollarSign, 
  Smartphone, 
  CreditCard, 
  Wallet,
  AlertCircle 
} from 'lucide-react'
import { useAuth } from '../../../contexts/AuthContext'
import { studentService } from '../../../features/students/services/studentService'

const PaymentForm = ({ onClose, onSubmit }) => {
  const { user } = useAuth()
  const [loading, setLoading] = useState(false)
  const [students, setStudents] = useState([])
  const [formData, setFormData] = useState({
    studentId: '',
    amount: '',
    paymentMethod: 'mobile_money',
    mobileMoneyProvider: 'mtn',
    phoneNumber: '',
    trimester: 'first'
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    loadStudents()
  }, [])

  const loadStudents = async () => {
    try {
      const response = await studentService.getStudents()
      setStudents(response.data || [])
    } catch (error) {
      console.error('Error loading students:', error)
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.studentId) {
      newErrors.studentId = 'Veuillez sélectionner un élève'
    }

    if (!formData.amount || formData.amount <= 0) {
      newErrors.amount = 'Le montant doit être supérieur à 0'
    }

    if (formData.paymentMethod === 'mobile_money') {
      if (!formData.phoneNumber) {
        newErrors.phoneNumber = 'Le numéro de téléphone est requis'
      } else if (!/^(\+225|225)?[0-9]{10}$/.test(formData.phoneNumber.replace(/\s/g, ''))) {
        newErrors.phoneNumber = 'Numéro de téléphone invalide'
      }
    }

    if (!formData.trimester) {
      newErrors.trimester = 'Veuillez sélectionner un trimestre'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setLoading(true)
    try {
      const paymentData = {
        ...formData,
        amount: parseFloat(formData.amount)
      }

      await onSubmit(paymentData)
    } catch (error) {
      console.error('Payment submission error:', error)
      setErrors({ submit: error.response?.data?.message || 'Erreur lors de l\'initiation du paiement' })
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }))
    
    // Clear error when field is updated
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }))
    }
  }

  const getTrimesterOptions = () => {
    const currentMonth = new Date().getMonth()
    let currentTrimester = 'first'
    
    if (currentMonth >= 4 && currentMonth <= 7) currentTrimester = 'second'
    if (currentMonth >= 8 && currentMonth <= 11) currentTrimester = 'third'
    
    return [
      { value: 'first', label: '1er Trimestre', current: currentTrimester === 'first' },
      { value: 'second', label: '2ème Trimestre', current: currentTrimester === 'second' },
      { value: 'third', label: '3ème Trimestre', current: currentTrimester === 'third' },
      { value: 'annual', label: 'Frais Annuels', current: false }
    ]
  }

  const formatPhoneNumber = (value) => {
    // Remove all non-digit characters
    const cleaned = value.replace(/\D/g, '')
    
    // Format based on length
    if (cleaned.length <= 2) {
      return cleaned
    } else if (cleaned.length <= 4) {
      return `${cleaned.slice(0, 2)} ${cleaned.slice(2)}`
    } else if (cleaned.length <= 6) {
      return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4)}`
    } else if (cleaned.length <= 8) {
      return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6)}`
    } else {
      return `${cleaned.slice(0, 2)} ${cleaned.slice(2, 4)} ${cleaned.slice(4, 6)} ${cleaned.slice(6, 8)} ${cleaned.slice(8, 10)}`
    }
  }

  const handlePhoneChange = (value) => {
    const formatted = formatPhoneNumber(value)
    handleChange('phoneNumber', formatted)
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-full max-w-md shadow-lg rounded-md bg-white">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-medium text-gray-900">
            Nouveau Paiement
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Error Alert */}
        {errors.submit && (
          <div className="mb-4 bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <AlertCircle className="h-5 w-5 text-red-400 mr-2" />
              <span className="text-sm text-red-700">{errors.submit}</span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Student Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Élève *
            </label>
            <select
              value={formData.studentId}
              onChange={(e) => handleChange('studentId', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                errors.studentId ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              <option value="">Sélectionner un élève</option>
              {students.map((student) => (
                <option key={student._id} value={student._id}>
                  {student.firstName} {student.lastName} - {student.studentId}
                </option>
              ))}
            </select>
            {errors.studentId && (
              <p className="mt-1 text-sm text-red-600">{errors.studentId}</p>
            )}
          </div>

          {/* Amount */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Montant (FCFA) *
            </label>
            <div className="relative rounded-md shadow-sm">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <DollarSign className="h-4 w-4 text-gray-400" />
              </div>
              <input
                type="number"
                min="0"
                step="0.01"
                value={formData.amount}
                onChange={(e) => handleChange('amount', e.target.value)}
                className={`block w-full pl-10 pr-3 py-2 border rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                  errors.amount ? 'border-red-300' : 'border-gray-300'
                }`}
                placeholder="0.00"
              />
            </div>
            {errors.amount && (
              <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
            )}
          </div>

          {/* Trimester */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Trimestre *
            </label>
            <select
              value={formData.trimester}
              onChange={(e) => handleChange('trimester', e.target.value)}
              className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                errors.trimester ? 'border-red-300' : 'border-gray-300'
              }`}
            >
              {getTrimesterOptions().map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label} {option.current ? '(Actuel)' : ''}
                </option>
              ))}
            </select>
            {errors.trimester && (
              <p className="mt-1 text-sm text-red-600">{errors.trimester}</p>
            )}
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Méthode de Paiement *
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => handleChange('paymentMethod', 'mobile_money')}
                className={`p-3 border rounded-md flex flex-col items-center justify-center transition-colors ${
                  formData.paymentMethod === 'mobile_money'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Smartphone className="h-5 w-5 mb-1" />
                <span className="text-xs">Mobile Money</span>
              </button>

              <button
                type="button"
                onClick={() => handleChange('paymentMethod', 'cash')}
                className={`p-3 border rounded-md flex flex-col items-center justify-center transition-colors ${
                  formData.paymentMethod === 'cash'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <Wallet className="h-5 w-5 mb-1" />
                <span className="text-xs">Espèces</span>
              </button>

              <button
                type="button"
                onClick={() => handleChange('paymentMethod', 'bank_transfer')}
                className={`p-3 border rounded-md flex flex-col items-center justify-center transition-colors ${
                  formData.paymentMethod === 'bank_transfer'
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                }`}
              >
                <CreditCard className="h-5 w-5 mb-1" />
                <span className="text-xs">Virement</span>
              </button>
            </div>
          </div>

          {/* Mobile Money Specific Fields */}
          {formData.paymentMethod === 'mobile_money' && (
            <>
              {/* Mobile Money Provider */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Opérateur *
                </label>
                <select
                  value={formData.mobileMoneyProvider}
                  onChange={(e) => handleChange('mobileMoneyProvider', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500"
                >
                  <option value="mtn">MTN Mobile Money</option>
                  <option value="moov">Moov Money</option>
                  <option value="vodafone">Vodafone Cash</option>
                </select>
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Numéro de Téléphone *
                </label>
                <div className="relative rounded-md shadow-sm">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <span className="text-gray-500 sm:text-sm">+225</span>
                  </div>
                  <input
                    type="text"
                    value={formData.phoneNumber}
                    onChange={(e) => handlePhoneChange(e.target.value)}
                    className={`block w-full pl-16 pr-3 py-2 border rounded-md focus:outline-none focus:ring-primary-500 focus:border-primary-500 ${
                      errors.phoneNumber ? 'border-red-300' : 'border-gray-300'
                    }`}
                    placeholder="07 00 00 00 00"
                    maxLength={14}
                  />
                </div>
                {errors.phoneNumber && (
                  <p className="mt-1 text-sm text-red-600">{errors.phoneNumber}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  Format: 07 00 00 00 00 ou 01 00 00 00 00
                </p>
              </div>

              {/* Mobile Money Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-md p-3">
                <h4 className="text-sm font-medium text-blue-800 mb-2">
                  Instructions pour le paiement Mobile Money
                </h4>
                <ul className="text-xs text-blue-700 space-y-1">
                  <li>• Vous recevrez une demande de paiement sur votre téléphone</li>
                  <li>• Entrez votre code secret pour confirmer le paiement</li>
                  <li>• Le statut sera mis à jour automatiquement</li>
                </ul>
              </div>
            </>
          )}

          {/* Cash/Bank Transfer Instructions */}
          {formData.paymentMethod !== 'mobile_money' && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-3">
              <h4 className="text-sm font-medium text-yellow-800 mb-2">
                Instructions pour le paiement {formData.paymentMethod === 'cash' ? 'en espèces' : 'par virement'}
              </h4>
              <p className="text-xs text-yellow-700">
                {formData.paymentMethod === 'cash' 
                  ? 'Veuillez vous présenter au secrétariat avec le montant exact. Un reçu vous sera délivré après paiement.'
                  : 'Veuillez effectuer le virement sur le compte bancaire de l\'établissement. Le statut sera mis à jour après confirmation.'
                }
              </p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-primary-600 border border-transparent rounded-md shadow-sm hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Traitement...
                </div>
              ) : (
                'Initier le Paiement'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PaymentForm