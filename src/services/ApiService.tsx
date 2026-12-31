import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import jwtDecode from 'jwt-decode';

import { API_CONFIG } from '../config/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';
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
      config.headers.set('Authorization', `Bearer ${token}`);
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export const signUp = async (secureId: string) => {
  await apiClient.post(API_ENDPOINTS.users, {
    username: secureId,
    password: secureId,
  });
};

export const getToken = async (secureId: string) => {
  const { data } = await apiClient.post(API_ENDPOINTS.token, {
    username: secureId,
    password: secureId,
  });

  await AsyncStorage.setItem(STORAGE_KEYS.accessToken, data.token);
  return data.token;
};

/** The id of the current user is stored in the payload of the access token. */
export const getUserId = async () => {
  const token = await AsyncStorage.getItem(STORAGE_KEYS.accessToken);

  if (!token) {
    throw new Error('Access token is missing');
  }

  return jwtDecode<{ user_id: string }>(token).user_id;
};
