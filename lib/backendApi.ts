import axios from 'axios';

// Llama directo al backend Quarkus (otro origen)
const BACKEND = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:8080';

const backendApi = axios.create({
  baseURL: BACKEND,
  headers: { 'Content-Type': 'application/json' },
});

// Incluir token en las peticiones al backend
backendApi.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('auth_token');
    if (token && config.headers) config.headers['Authorization'] = `Bearer ${token}`;
  }
  return config;
});

backendApi.interceptors.response.use(
  (r) => r,
  (error) => {
    // manejar refresh token o logout aquí si es necesario
    return Promise.reject(error);
  }
);

export default backendApi;
