import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8080/api',
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 403) {
      alert("Access Denied: You don't have permission to perform this action.");
    }
    return Promise.reject(error);
  }
);

export const login = (data) => api.post('/auth/login', data);
export const register = (data) => api.post('/auth/register', data); // <-- ADD THIS LINE

export const fetchDashboardSummary = () => api.get('/dashboard/summary');
export const fetchRecords = (params) => api.get('/records', { params });
export const createRecord = (data) => api.post('/records', data);