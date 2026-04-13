import Axios from 'axios';

const axios = Axios.create({
    baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
    headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json',
    },
    withCredentials: true,
    withXSRFToken: true,
    timeout: 15000,
});

// Global response interceptor for error handling
axios.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response) {
            switch (error.response.status) {
                case 401:
                    // Only redirect if trying to access a protected page, or let React Router handle it.
                    // We remove forced redirect to avoid breaking the public landing page '/' and '/register'.
                    break;
                case 419:
                    // CSRF token mismatch — éviter la boucle infinie de reload()
                    console.warn('Action rejetée (CSRF invalide). Redirection vers /login.');
                    window.location.href = '/login';
                    break;
                case 429:
                    // Rate limited
                    console.warn('Trop de requêtes. Veuillez patienter.');
                    break;
                case 500:
                    console.error('Erreur serveur interne.');
                    break;
            }
        } else if (error.code === 'ECONNABORTED') {
            console.error('La requête a expiré (timeout).');
        }
        return Promise.reject(error);
    }
);

export default axios;
