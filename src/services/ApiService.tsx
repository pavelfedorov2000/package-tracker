import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { Storage } from '../enum/storage';

export const apiClient = axios.create({
  baseURL: 'https://api.packagetracker-staging.alignedcode.com/',
});

apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem(Storage.AccessToken);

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

  await AsyncStorage.setItem(Storage.AccessToken, data.token);
  return data.token;
};

export const getTokenFromStorage = async () => {
  return AsyncStorage.getItem(Storage.AccessToken);
};
