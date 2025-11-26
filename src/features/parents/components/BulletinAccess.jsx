import React, { useState, useEffect } from 'react'
import { usePaymentStatus } from '../../../hooks/usePaymentStatus'
import { parentService } from '../services/parentService'
import { Download, FileText, Eye, AlertCircle } from 'lucide-react'

const BulletinAccess = ({ studentId, studentName }) => {
  const [bulletins, setBulletins] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isPaymentCurrent, loading: paymentLoading } = usePaymentStatus(studentId)

  useEffect(() => {
    loadBulletins()
  }, [studentId])

  const loadBulletins = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await parentService.getStudentBulletins(studentId)
      setBulletins(response.data.bulletins)
    } catch (error) {
      console.error('Erreur chargement bulletins:', error)
      // Don't set error for payment-related issues, let payment status handle it
      if (error.response?.status !== 403) {
        setError(error.response?.data?.message || 'Erreur lors du chargement des bulletins')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (bulletinId, bulletin) => {
    try {
      const response = await parentService.downloadBulletin(bulletinId)
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `bulletin-${studentName.replace(/\s+/g, '-')}-${bulletin.trimester}-${bulletin.academicYear}.pdf`
      link.click()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erreur téléchargement:', error)
      alert('Erreur lors du téléchargement du bulletin. Veuillez réessayer.')
    }
  }

  const handlePreview = async (bulletinId) => {
    try {
      const response = await parentService.downloadBulletin(bulletinId)
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      window.open(url, '_blank')
      // Clean up after a delay to ensure the PDF opens
      setTimeout(() => window.URL.revokeObjectURL(url), 1000)
    } catch (error) {
      console.error('Erreur prévisualisation:', error)
      alert('Erreur lors de la prévisualisation du bulletin. Veuillez réessayer.')
    }
  }

  const getTrimesterLabel = (trimester) => {
    const labels = {
      first: '1er Trimestre',
      second: '2ème Trimestre',
      third: '3ème Trimestre',
      annual: 'Annuel'
    }
    return labels[trimester] || trimester
  }

  const getMentionBadgeColor = (mention) => {
    const colors = {
      'Excellent': 'bg-green-100 text-green-800',
      'Très Bien': 'bg-blue-100 text-blue-800',
      'Bien': 'bg-indigo-100 text-indigo-800',
      'Assez Bien': 'bg-yellow-100 text-yellow-800',
      'Passable': 'bg-orange-100 text-orange-800'
    }
    return colors[mention] || 'bg-gray-100 text-gray-800'
  }

  if (loading || paymentLoading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <AlertCircle className="h-5 w-5 text-red-400" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">Erreur</h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
            <div className="mt-4">
              <button
                onClick={loadBulletins}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-red-600 hover:bg-red-700"
              >
                Réessayer
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!isPaymentCurrent) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <div className="flex">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-lg font-medium text-yellow-800">
              Accès restreint aux bulletins
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                Le paiement des frais scolaires est requis pour accéder aux bulletins de {studentName}.
              </p>
              <p className="mt-2">
                Veuillez régulariser votre situation auprès de la direction de l'établissement ou procéder au paiement en ligne.
              </p>
            </div>
            <div className="mt-4">
              <button
                onClick={() => window.location.href = '/payments'}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-yellow-600 hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-yellow-500"
              >
                Procéder au paiement
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white shadow overflow-hidden sm:rounded-lg">
      <div className="px-4 py-5 sm:px-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Bulletins de {studentName}
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-gray-500">
          Consultez et téléchargez les bulletins de notes
        </p>
      </div>
      
      {bulletins.length === 0 ? (
        <div className="px-4 py-12 text-center">
          <FileText className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">Aucun bulletin disponible</h3>
          <p className="mt-1 text-sm text-gray-500">
            Les bulletins seront disponibles après leur publication par l'établissement.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-gray-200">
          {bulletins.map((bulletin) => (
            <li key={bulletin._id}>
              <div className="px-4 py-4 flex items-center justify-between sm:px-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-center flex-1">
                  <div className="flex-shrink-0">
                    <FileText className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="ml-4 flex-1">
                    <div className="text-sm font-medium text-gray-900">
                      {getTrimesterLabel(bulletin.trimester)} - {bulletin.academicYear}
                    </div>
                    <div className="text-sm text-gray-500 mt-1">
                      Classe: {bulletin.class?.name || 'N/A'}
                      {bulletin.statistics?.average && (
                        <> | Moyenne: <strong className="text-gray-700">{bulletin.statistics.average.toFixed(2)}</strong></>
                      )}
                      {bulletin.statistics?.rank && (
                        <> | Rang: <strong className="text-gray-700">{bulletin.statistics.rank}</strong></>
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      {bulletin.statistics?.mention && (
                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${getMentionBadgeColor(bulletin.statistics.mention)}`}>
                          {bulletin.statistics.mention}
                        </span>
                      )}
                      {bulletin.publishedAt && (
                        <span className="text-xs text-gray-400">
                          Publié le {new Date(bulletin.publishedAt).toLocaleDateString('fr-FR', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2 ml-4">
                  <button
                    onClick={() => handlePreview(bulletin._id)}
                    className="inline-flex items-center px-3 py-2 border border-gray-300 text-sm leading-5 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                    title="Prévisualiser"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Voir
                  </button>
                  <button
                    onClick={() => handleDownload(bulletin._id, bulletin)}
                    className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
                    title="Télécharger PDF"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    PDF
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default BulletinAccess