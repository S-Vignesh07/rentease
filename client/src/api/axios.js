import axios from 'axios';

const api = axios.create({ 
  // Use relative path in production, localhost in dev
  baseURL: import.meta.env.DEV ? 'http://localhost:5000/api' : '/api' 
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});

export default api;