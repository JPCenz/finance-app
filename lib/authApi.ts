import axios from 'axios';

// Proxy hacia Next.js API routes (misma-origin), usado para autenticación
const authApi = axios.create({
  baseURL: process.env.NEXT_PUBLIC_AUTH_PROXY_BASE || '/api',
  headers: { 'Content-Type': 'application/json' },
});

// No incluir token automático para login/register, pero manejar 401 global
authApi.interceptors.response.use(
  (r) => r,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
      }
    }
    return Promise.reject(error);
  }
);

export default authApi;
