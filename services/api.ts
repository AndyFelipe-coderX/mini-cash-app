import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Use localhost for web/iOS simulator, 10.0.2.2 for Android emulator
// const getBaseUrl = () => {
//     if (Platform.OS === 'android') {
//         return 'http://10.0.2.2:3001/api';
//     }
//     return 'http://localhost:3001/api';
// };

// export const API_URL = getBaseUrl();
// export const API_URL = Platform.OS === 'android'
//  ? 'http://10.0.2.2:3001/api'
//  : 'http://localhost:3001/api';

export const API_URL = 'https://mini-cash-backendmini-cash-api.onrender.com/api';

console.log('🔗 Usando API URL:', API_URL);

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor to inject JWT token into all requests
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);
