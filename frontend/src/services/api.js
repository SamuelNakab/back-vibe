import axios from 'axios';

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
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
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
  comenzar: (id) => api.put(`/pedidos/${id}/comenzar`),
  entregar: (id) => api.put(`/pedidos/${id}/entregar`),
  delete: (id) => api.delete(`/pedidos/${id}`),
};

export default api;

