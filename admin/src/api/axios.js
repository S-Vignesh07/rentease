import axios from 'axios';

const api = axios.create({ 
  // Use relative /api for production, localhost for dev
  baseURL: import.meta.env.DEV ? 'http://localhost:5000/api' : '/api' 
});

api.interceptors.request.use((cfg) => {
  const token = localStorage.getItem('admin_token');
  if (token) cfg.headers.Authorization = `Bearer ${token}`;
  return cfg;
});
export default api;