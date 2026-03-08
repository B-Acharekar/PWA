import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for centralized error handling
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    // We can dispatch global error notifications here if Redux is integrated
    const message = error.response?.data?.error || error.message || 'An unknown error occurred';
    console.error('[API Error]:', message);
    return Promise.reject(new Error(message));
  }
);

export default apiClient;
