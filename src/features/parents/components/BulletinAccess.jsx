import React, { useState, useEffect } from 'react'
import { usePaymentStatus } from '../../../hooks/usePaymentStatus'
import { parentService } from '../services/parentService'
import { Download, FileText, Eye } from 'lucide-react'

const BulletinAccess = ({ studentId, studentName }) => {
  const [bulletins, setBulletins] = useState([])
  const [loading, setLoading] = useState(true)
  const { isPaymentCurrent } = usePaymentStatus(studentId)

  useEffect(() => {
    loadBulletins()
  }, [studentId])

  const loadBulletins = async () => {
    try {
      const response = await parentService.getStudentBulletins(studentId)
      setBulletins(response.data.bulletins)
    } catch (error) {
      console.error('Erreur chargement bulletins:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = async (bulletinId) => {
    try {
      const response = await parentService.downloadBulletin(bulletinId)
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = `bulletin-${studentName}-${bulletinId}.pdf`
      link.click()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erreur téléchargement:', error)
    }
  }

  const handlePreview = async (bulletinId) => {
    try {
      const response = await parentService.downloadBulletin(bulletinId)
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const url = window.URL.createObjectURL(blob)
      window.open(url, '_blank')
    } catch (error) {
      console.error('Erreur prévisualisation:', error)
    }
  }

  const getTrimesterLabel = (trimester) => {
    const labels = {
      first: '1er Trimestre',
      second: '2ème Trimestre',
      third: '3ème Trimestre'
    }
    return labels[trimester] || trimester
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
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
                Veuillez régulariser votre situation auprès de la direction de l'établissement.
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
              <div className="px-4 py-4 flex items-center justify-between sm:px-6">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <FileText className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900">
                      {getTrimesterLabel(bulletin.trimester)} - {bulletin.academicYear}
                    </div>
                    <div className="text-sm text-gray-500">
                      Classe: {bulletin.class?.name} | 
                      Moyenne: <strong>{bulletin.statistics?.average || 'N/A'}</strong> | 
                      Rang: <strong>{bulletin.statistics?.rank || 'N/A'}</strong>
                      {bulletin.statistics?.mention && (
                        <span className="ml-2 px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                          {bulletin.statistics.mention}
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">
                      Publié le {new Date(bulletin.publishedAt).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handlePreview(bulletin._id)}
                    className="inline-flex items-center px-3 py-1 border border-gray-300 text-sm leading-5 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    Voir
                  </button>
                  <button
                    onClick={() => handleDownload(bulletin._id)}
                    className="inline-flex items-center px-3 py-1 border border-transparent text-sm leading-5 font-medium rounded-md text-white bg-primary-600 hover:bg-primary-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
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