import { mockAdapter } from './mockAdapter';

import { apiClient } from '@shared/api';
import { API_CONFIG } from '@shared/config';

/** Must be called before the first request. */
export const setupMocks = () => {
  if (API_CONFIG.isMocked) {
    apiClient.defaults.adapter = mockAdapter;
  }
};
