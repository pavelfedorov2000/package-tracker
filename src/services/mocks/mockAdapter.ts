import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from 'axios';

import { API_ENDPOINTS } from '../../constants/apiEndpoints';
import { REG_EXP_PATTERNS } from '../../constants/regExpPatterns';
import { TRACKING_STATUSES } from '../../constants/trackingStatuses';
import { Package } from '../../interfaces/Package';
import { MOCK_CARRIERS } from './carriers';
import { MOCK_DELAY_MS, MOCK_TOKEN } from './constants';
import { getPackages, savePackages } from './packagesStorage';
import { TMockResult } from './types';

const NOT_FOUND: TMockResult = { status: 404, data: { detail: 'Not found.' } };

const createPackage = async (body: Partial<Package>) => {
  const now = new Date().toISOString();
  const newPackage: Package = {
    id: `mock-${Date.now()}`,
    userTitle: body.userTitle,
    trackingCode: body.trackingCode ?? '',
    // The app sends the readable name, but receives the carrier code
    carrier: MOCK_CARRIERS.find(({ readable }) => readable === body.carrier)
      ?.string,
    status: TRACKING_STATUSES.unknown,
    createdAt: now,
    updatedAt: now,
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [],
  };

  await savePackages([...(await getPackages()), newPackage]);
  return { status: 201, data: newPackage };
};

const updatePackage = async (id: string, body: Partial<Package>) => {
  const packages = await getPackages();
  const currentPackage = packages.find((item) => item.id === id);

  if (!currentPackage) {
    return NOT_FOUND;
  }

  const updatedPackage: Package = {
    ...currentPackage,
    ...body,
    ...(body.userDeliveryMark && { status: TRACKING_STATUSES.delivered }),
    updatedAt: new Date().toISOString(),
  };

  await savePackages(
    packages.map((item) => (item.id === id ? updatedPackage : item)),
  );
  return { status: 200, data: updatedPackage };
};

const deletePackage = async (id: string) => {
  const packages = await getPackages();
  await savePackages(packages.filter((item) => item.id !== id));
  return { status: 204 };
};

const getMockResult = async (
  method: string,
  url: string,
  body: Partial<Package>,
): Promise<TMockResult> => {
  const packageId = url.match(REG_EXP_PATTERNS.tracker)?.[1];

  if (packageId && method === 'patch') {
    return updatePackage(packageId, body);
  }
  if (packageId && method === 'delete') {
    return deletePackage(packageId);
  }
  if (method === 'get' && REG_EXP_PATTERNS.trackers.test(url)) {
    return { status: 200, data: await getPackages() };
  }

  switch (`${method} ${url}`) {
    case `get ${API_ENDPOINTS.carriers}`: {
      return { status: 200, data: MOCK_CARRIERS };
    }
    case `post ${API_ENDPOINTS.users}`: {
      return { status: 201, data: {} };
    }
    case `post ${API_ENDPOINTS.token}`: {
      return { status: 200, data: { token: MOCK_TOKEN } };
    }
    case `post ${API_ENDPOINTS.createTracker}`: {
      return createPackage(body);
    }
    default: {
      return NOT_FOUND;
    }
  }
};

export const mockAdapter = async (
  config: InternalAxiosRequestConfig,
): Promise<AxiosResponse> => {
  await new Promise((resolve) => {
    setTimeout(resolve, MOCK_DELAY_MS);
  });

  const { status, data } = await getMockResult(
    config.method ?? 'get',
    config.url ?? '',
    config.data ? JSON.parse(config.data) : {},
  );
  const response = { status, data, statusText: '', headers: {}, config };

  if (status >= 400) {
    throw new AxiosError(
      `Request failed with status code ${status}`,
      AxiosError.ERR_BAD_REQUEST,
      config,
      undefined,
      response,
    );
  }

  return response;
};
