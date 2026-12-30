import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { API_CONFIG } from '../config/api';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { mockAdapter } from './mocks';

export const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  ...(API_CONFIG.isMocked && { adapter: mockAdapter }),
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem(STORAGE_KEYS.accessToken);

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export const signUp = async (secureId: string) => {
  await apiClient.post('api/v1/users/', {
    username: secureId,
    password: secureId,
  });
};

export const getToken = async (secureId: string) => {
  const { data } = await apiClient.post('api/v1/auth/token/', {
    username: secureId,
    password: secureId,
  });

  await AsyncStorage.setItem(STORAGE_KEYS.accessToken, data.token);
  return data.token;
};

export const getTokenFromStorage = async () => {
  return AsyncStorage.getItem(STORAGE_KEYS.accessToken);
};
