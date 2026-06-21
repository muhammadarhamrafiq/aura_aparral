import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api', // Your backend URL
});

// Interceptor to attach Admin JWT token if it exists in localStorage
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('adminToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;