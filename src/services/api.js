import axios from 'axios';

// Configurar interceptores globales de Axios una única vez
if (!axios.defaults._sanMarcosInterceptorsConfigured) {
  axios.defaults._sanMarcosInterceptorsConfigured = true;

  // Adjuntar token JWT en cada petición saliente si existe
  axios.interceptors.request.use(
    (config) => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch {
        // Ignorar si localStorage no está disponible (entornos de prueba)
      }
      return config;
    },
    (error) => Promise.reject(error)
  );

  // Manejar respuestas 401 (token expirado o inválido)
  axios.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        try {
          localStorage.removeItem('token');
          localStorage.removeItem('usuarioAutenticado');
        } catch {
          // Ignorar en tests
        }
      }
      return Promise.reject(error);
    }
  );
}

export default axios;
