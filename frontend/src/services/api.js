import axios from 'axios';
import { decryptToken } from '../utils/tokenEncryption';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:9000';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const encryptedToken = localStorage.getItem('token');
    if (encryptedToken) {
      const token = decryptToken(encryptedToken);
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      } else {
        // If decryption fails, remove the corrupted token
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle token expiration
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    // Log error for debugging
    if (error.response) {
      console.error('API Error:', error.response.status, error.response.data);
    } else if (error.request) {
      console.error('Network Error:', error.request);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (usuario) => api.post('/auth/register', { usuario }),
  login: (email, password) => api.post('/auth/login', { email, password }),
};

// Platos API
export const platosAPI = {
  getAll: () => api.get('/platos'),
  getById: (id) => api.get(`/platos/${id}`),
  getByTipo: (tipo) => api.get(`/platos/tipo/${tipo}`),
  create: (plato) => api.post('/platos', plato),
  update: (id, plato) => api.put(`/platos/${id}`, plato),
  delete: (id) => api.delete(`/platos/${id}`),
};

// Pedidos API
export const pedidosAPI = {
  getAll: () => api.get('/pedidos'),
  getByUser: () => api.get('/pedidos/usuario'),
  getById: (id) => api.get(`/pedidos/${id}`),
  create: (platos) => api.post('/pedidos', { platos }),
  aceptar: (id) => api.put(`/pedidos/${id}/aceptar`),
  rechazar: (id) => api.put(`/pedidos/${id}/rechazar`),
  comenzar: (id) => api.put(`/pedidos/${id}/comenzar`),
  entregar: (id) => api.put(`/pedidos/${id}/entregar`),
  delete: (id) => api.delete(`/pedidos/${id}`),
};

export default api;

