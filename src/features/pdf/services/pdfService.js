import apiClient from '../../../services/api/apiClient'
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints'

export const pdfService = {
  /**
   * Prévisualiser un bulletin
   */
  previewBulletin: async (studentId, trimester, generalAppreciation = '') => {
    try {
      const response = await apiClient.post(
        `${ENDPOINTS.PDF.BASE}/bulletin/preview`, 
        {
          studentId,
          trimester,
          generalAppreciation
        }, 
        { 
          responseType: 'blob',
          timeout: 30000 // 30 secondes timeout pour la génération PDF
        }
      )

      // Créer et ouvrir le PDF dans un nouvel onglet
      const blob = new Blob([response.data], { type: 'application/pdf' })
      const pdfUrl = window.URL.createObjectURL(blob)
      window.open(pdfUrl, '_blank')
      
      // Nettoyer après un délai
      setTimeout(() => {
        window.URL.revokeObjectURL(pdfUrl)
      }, 1000)
      
      return { success: true, pdfUrl }
    } catch (error) {
      console.error('Error previewing bulletin:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la prévisualisation du bulletin'
      )
    }
  },

  /**
   * Télécharger un bulletin existant
   */
  downloadBulletin: async (bulletinId) => {
    try {
      const url = buildUrl(`${ENDPOINTS.PDF.BASE}/bulletin/:id`, { id: bulletinId })
      const response = await apiClient.get(url, { 
        responseType: 'blob',
        timeout: 30000
      })
      
      this.downloadFile(response.data, `bulletin-${bulletinId}.pdf`)
      return { success: true }
    } catch (error) {
      console.error('Error downloading bulletin:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors du téléchargement du bulletin'
      )
    }
  },

  /**
   * Générer un rapport de classe
   */
  generateClassReport: async (classId, trimester) => {
    try {
      const url = buildUrl(
        `${ENDPOINTS.PDF.BASE}/report/class/:classId/trimester/:trimester`, 
        { classId, trimester }
      )
      const response = await apiClient.get(url, { 
        responseType: 'blob',
        timeout: 45000 // 45 secondes pour les rapports
      })
      
      this.downloadFile(response.data, `rapport-classe-${classId}-${trimester}.pdf`)
      return { success: true }
    } catch (error) {
      console.error('Error generating class report:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la génération du rapport de classe'
      )
    }
  },

  /**
   * Générer un rapport d'école
   */
  generateSchoolReport: async (trimester) => {
    try {
      const url = buildUrl(
        `${ENDPOINTS.PDF.BASE}/report/school/trimester/:trimester`, 
        { trimester }
      )
      const response = await apiClient.get(url, { 
        responseType: 'blob',
        timeout: 60000 // 1 minute pour les rapports d'école
      })
      
      this.downloadFile(response.data, `rapport-ecole-${trimester}.pdf`)
      return { success: true }
    } catch (error) {
      console.error('Error generating school report:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la génération du rapport d\'école'
      )
    }
  },

  /**
   * Générer un certificat de scolarité
   */
  generateStudentCertificate: async (studentId) => {
    try {
      const url = buildUrl(
        `${ENDPOINTS.PDF.BASE}/certificate/student/:id`, 
        { id: studentId }
      )
      const response = await apiClient.get(url, { 
        responseType: 'blob',
        timeout: 30000
      })
      
      this.downloadFile(response.data, `certificat-scolarite-${studentId}.pdf`)
      return { success: true }
    } catch (error) {
      console.error('Error generating student certificate:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la génération du certificat de scolarité'
      )
    }
  },

  /**
   * Générer un reçu de paiement
   */
  generatePaymentReceipt: async (paymentId) => {
    try {
      const url = buildUrl(
        `${ENDPOINTS.PDF.BASE}/receipt/payment/:id`, 
        { id: paymentId }
      )
      const response = await apiClient.get(url, { 
        responseType: 'blob',
        timeout: 30000
      })
      
      this.downloadFile(response.data, `recu-paiement-${paymentId}.pdf`)
      return { success: true }
    } catch (error) {
      console.error('Error generating payment receipt:', error)
      throw new Error(
        error.response?.data?.message || 
        'Erreur lors de la génération du reçu de paiement'
      )
    }
  },

  /**
   * Helper method to download files
   */
  downloadFile: (blobData, filename) => {
    const blob = new Blob([blobData], { type: 'application/pdf' })
    const downloadUrl = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = downloadUrl
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(downloadUrl)
  }
}

export default pdfService