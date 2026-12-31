import type { TPackage } from '../model';

import { API_ENDPOINTS, apiClient, getUserId } from '@shared/api';

export type TCreatePackageData = {
  trackingCode: string;
  /** Readable name of the carrier */
  carrier: string;
  userTitle: string;
};

export const getPackages = async () => {
  const userId = await getUserId();
  const { data } = await apiClient.get<TPackage[]>(
    API_ENDPOINTS.getTrackers(userId),
  );

  return data;
};

export const createPackage = async (packageData: TCreatePackageData) => {
  const { data } = await apiClient.post<TPackage>(API_ENDPOINTS.createTracker, {
    ...packageData,
    testMode: false,
  });

  return data;
};

export const updatePackage = async (
  id: string,
  changes: Partial<Pick<TPackage, 'userTitle' | 'userDeliveryMark'>>,
) => {
  const userId = await getUserId();
  const { data } = await apiClient.patch<TPackage>(
    API_ENDPOINTS.getTracker(userId, id),
    changes,
  );

  return data;
};

export const deletePackage = async (id: string) => {
  const userId = await getUserId();
  await apiClient.delete(API_ENDPOINTS.getTracker(userId, id));
};
