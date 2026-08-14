import axios from 'axios';

// Créez une instance d'Axios
const apiService = axios.create({
    baseURL: 'http://localhost:3000', // Mettez à jour à 3000
});

// Intercepteur pour ajouter le token dans les headers
apiService.interceptors.request.use(config => {
    const token = localStorage.getItem('token'); // Récupérez le token depuis localStorage
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Ajoutez le token
    }
    return config;
}, error => {
    return Promise.reject(error);
});

// // Fonction pour la connexion
// export const login = (credentials) => {
//   return apiService.post('/login', credentials);
// };

export default apiService;