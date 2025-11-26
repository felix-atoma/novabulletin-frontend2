import apiClient from '../../../services/api/apiClient';
import { ENDPOINTS, buildUrl } from '../../../services/api/endpoints';

export const classService = {
  /**
   * Get all classes - DONNÉES RÉELLES
   */
  getAllClasses: async (params = {}) => {
    try {
      console.log('📡 Fetching REAL classes data from API...', params);
      const response = await apiClient.get(ENDPOINTS.CLASSES.BASE, { params });
      return response.data;
    } catch (error) {
      console.error('❌ Error fetching REAL classes data:', error);
      const errorMessage = error.response?.data?.message || 
                          error.message || 
                          'Erreur de connexion au serveur';
      throw new Error(errorMessage);
    }
  },

  /**
   * Get class by ID
   */
  getClass: async (classId) => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id`, { id: classId });
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching class:', error);
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors du chargement de la classe'
      );
    }
  },

  /**
   * Create new class
   */
  createClass: async (classData) => {
    try {
      const response = await apiClient.post(ENDPOINTS.CLASSES.BASE, classData);
      return response.data;
    } catch (error) {
      console.error('Error creating class:', error);
      if (error.response?.data?.errors) {
        const validationErrors = error.response.data.errors.join(', ');
        throw new Error(`Erreur de validation: ${validationErrors}`);
      }
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors de la création de la classe'
      );
    }
  },

  /**
   * Update class
   */
  updateClass: async (classId, classData) => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id`, { id: classId });
      const response = await apiClient.patch(url, classData);
      return response.data;
    } catch (error) {
      console.error('Error updating class:', error);
      if (error.response?.data?.errors) {
        const validationErrors = error.response.data.errors.join(', ');
        throw new Error(`Erreur de validation: ${validationErrors}`);
      }
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors de la modification de la classe'
      );
    }
  },

  /**
   * Delete class
   */
  deleteClass: async (classId) => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id`, { id: classId });
      const response = await apiClient.delete(url);
      return response.data;
    } catch (error) {
      console.error('Error deleting class:', error);
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors de la suppression de la classe'
      );
    }
  },

  /**
   * Get students by class
   */
  getClassStudents: async (classId) => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id/students`, { id: classId });
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching class students:', error);
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors du chargement des élèves de la classe'
      );
    }
  },

  /**
   * Get class statistics
   */
  getClassStatistics: async (classId, trimester = '1') => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id/stats/:trimester`, { 
        id: classId, 
        trimester 
      });
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching class statistics:', error);
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors du chargement des statistiques de la classe'
      );
    }
  },

  /**
   * Get class subjects
   */
  getClassSubjects: async (classId) => {
    if (!classId) {
      throw new Error('ID de classe requis');
    }
    try {
      const url = buildUrl(`${ENDPOINTS.CLASSES.BASE}/:id/subjects`, { id: classId });
      const response = await apiClient.get(url);
      return response.data;
    } catch (error) {
      console.error('Error fetching class subjects:', error);
      throw new Error(
        error.response?.data?.message || 
        error.message || 
        'Erreur lors du chargement des matières de la classe'
      );
    }
  },

  /**
   * Get available series for a level
   */
  getAvailableSeries: async (level) => {
    try {
      const response = await apiClient.get(`${ENDPOINTS.CLASSES.BASE}/series/available`, {
        params: { level }
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching available series:', error);
      // Retourner les séries par défaut en cas d'erreur
      return {
        status: 'success',
        data: {
          series: ['A4', 'D', 'C', 'E', 'F', 'A2'],
          forLevel: level
        }
      };
    }
  },

  /**
   * Helper function to get series label
   */
  getSeriesLabel: (series) => {
    const seriesLabels = {
      'A4': 'Série A4 - Littéraire',
      'D': 'Série D - Scientifique',
      'C': 'Série C - Mathématiques',
      'E': 'Série E - Technologique',
      'F': 'Série F - Économie',
      'A2': 'Série A2 - Arts'
    };
    return seriesLabels[series] || series;
  },

  /**
   * Helper function to get level label
   */
  getLevelLabel: (level) => {
    const levelLabels = {
      'ps': 'Petite Section',
      'ms': 'Moyenne Section',
      'gs': 'Grande Section',
      'cp': 'CP',
      'ce1': 'CE1',
      'ce2': 'CE2',
      'cm1': 'CM1',
      'cm2': 'CM2',
      '6e': '6ème',
      '5e': '5ème',
      '4e': '4ème',
      '3e': '3ème',
      '2nde': '2nde',
      '1ere': '1ère',
      'terminale': 'Terminale'
    };
    return levelLabels[level] || level;
  },

  /**
   * Check if level requires series
   */
  levelRequiresSeries: (level) => {
    return ['2nde', '1ere', 'terminale'].includes(level);
  }
};

export default classService;