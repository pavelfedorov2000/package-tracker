import type { TCarrier, TCarrierResponse } from '../model';

import { API_ENDPOINTS, apiClient } from '@shared/api';

export const getCarriers = async (): Promise<TCarrier[]> => {
  const { data } = await apiClient.get<TCarrierResponse[]>(
    API_ENDPOINTS.carriers,
  );

  return data.map(({ string, ...carrier }) => ({ ...carrier, title: string }));
};
