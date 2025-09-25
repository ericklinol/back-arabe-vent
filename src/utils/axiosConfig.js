import axios from 'axios';

const apiClient = axios.create({
    baseURL: process.env.REACT_APP_URL_BASE || 'http://localhost:8080',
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

export default apiClient;
