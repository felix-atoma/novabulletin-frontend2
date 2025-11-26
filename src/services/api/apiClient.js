import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000, // Increased to 15 seconds for better reliability
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true
});

// Request interceptor to add JWT token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    // Log requests in development
    if (import.meta.env.DEV) {
      console.log(`🚀 API Request: ${config.method.toUpperCase()} ${config.url}`, {
        data: config.data,
        params: config.params
      });
    }
    
    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for global error handling
apiClient.interceptors.response.use(
  (response) => {
    // Log successful responses in development
    if (import.meta.env.DEV) {
      console.log(`✅ API Response: ${response.config.method.toUpperCase()} ${response.config.url}`, {
        status: response.status,
        data: response.data
      });
    }
    return response;
  },
  (error) => {
    // Handle network errors
    if (!error.response) {
      if (error.code === 'ECONNABORTED') {
        error.message = 'La requête a expiré. Veuillez réessayer.';
      } else if (error.code === 'ERR_NETWORK') {
        error.message = 'Erreur réseau. Impossible de se connecter au serveur.';
      } else {
        error.message = 'Erreur de connexion. Veuillez vérifier votre connexion internet.';
      }
      
      console.error('❌ Network Error:', error.message);
      return Promise.reject(error);
    }

    const { status, data } = error.response;

    // Log errors in development
    if (import.meta.env.DEV) {
      console.error(`❌ API Error: ${error.config?.method?.toUpperCase()} ${error.config?.url}`, {
        status,
        message: data?.message,
        errors: data?.errors,
        data,
        requestData: error.config?.data ? JSON.parse(error.config.data) : null
      });
    }

    // Handle specific HTTP status codes
    switch (status) {
      case 400:
        // Bad Request - validation errors
        error.message = data?.message || 'Requête invalide. Veuillez vérifier vos données.';
        break;

      case 401:
        // Unauthorized - clear token and redirect to login
        error.message = data?.message || 'Session expirée. Veuillez vous reconnecter.';
        localStorage.removeItem('token');
        
        // Only redirect if not already on login/register page
        if (!window.location.pathname.includes('/login') && 
            !window.location.pathname.includes('/register')) {
          setTimeout(() => {
            window.location.href = '/login';
          }, 100);
        }
        break;

      case 403:
        // Forbidden - no permission
        error.message = data?.message || 'Accès refusé. Vous n\'avez pas les permissions nécessaires.';
        break;

      case 404:
        // Not Found
        error.message = data?.message || 'Ressource introuvable.';
        break;

      case 409:
        // Conflict - duplicate entry
        error.message = data?.message || 'Conflit de données. Cette ressource existe déjà.';
        break;

      case 422:
        // Unprocessable Entity - validation error
        error.message = data?.message || 'Données invalides. Veuillez vérifier vos entrées.';
        break;

      case 429:
        // Too Many Requests
        error.message = 'Trop de requêtes. Veuillez patienter quelques instants.';
        break;

      case 500:
        // Internal Server Error
        error.message = 'Erreur serveur. Veuillez réessayer plus tard.';
        break;

      case 503:
        // Service Unavailable
        error.message = 'Service temporairement indisponible. Veuillez réessayer plus tard.';
        break;

      default:
        // Use server message if available, otherwise generic error
        error.message = data?.message || `Erreur ${status}. Veuillez réessayer.`;
    }

    return Promise.reject(error);
  }
);

// Helper function to handle file uploads
export const uploadFile = async (endpoint, file, additionalData = {}) => {
  const formData = new FormData();
  formData.append('file', file);
  
  // Add any additional data fields
  Object.keys(additionalData).forEach(key => {
    formData.append(key, additionalData[key]);
  });

  const response = await apiClient.post(endpoint, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

// Helper function to download files
export const downloadFile = async (endpoint, filename) => {
  const response = await apiClient.get(endpoint, {
    responseType: 'blob',
  });

  // Create a download link
  const url = window.URL.createObjectURL(new Blob([response.data]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);

  return response.data;
};

export default apiClient;