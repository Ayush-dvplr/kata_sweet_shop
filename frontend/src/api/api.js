import axios from 'axios';

//const API_BASE_URL = 'http://localhost:8000/api';
const API_BASE_URL = 'https://project.altechsolution.in/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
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

export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
};

export const uploadAPI = {
  uploadImage: (formData) => {
    return apiClient.post('/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },
};

export const sweetsAPI = {
  getAll: () => apiClient.get('/sweets'),
  search: (params) => apiClient.get('/sweets/search', { params }),
  getById: (id) => apiClient.get(`/sweets/${id}`),
  purchase: (id) => apiClient.post(`/sweets/${id}/purchase`),
  create: (data) => apiClient.post('/sweets', data),
  update: (id, data) => apiClient.put(`/sweets/${id}`, data),
  delete: (id) => apiClient.delete(`/sweets/${id}`),
  restock: (id, quantity) => apiClient.post(`/sweets/${id}/restock`, { quantity }),
};

export default apiClient;
