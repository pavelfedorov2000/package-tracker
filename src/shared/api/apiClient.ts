import axios from 'axios';

import { getAccessToken } from './accessToken';

import { API_CONFIG } from '@shared/config';

export const apiClient = axios.create({ baseURL: API_CONFIG.baseURL });

apiClient.interceptors.request.use(async (config) => {
  const token = await getAccessToken();

  if (token) {
    config.headers.set('Authorization', `Bearer ${token}`);
  }
  return config;
});
