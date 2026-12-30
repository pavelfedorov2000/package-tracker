const getTrackers = (userId: string) => `users/${userId}/trackers/`;

/** Paths are relative to `API_CONFIG.baseURL`, which already contains `api/v1`. */
export const API_ENDPOINTS = {
  users: 'users/',
  token: 'auth/token/',
  carriers: 'carriers/',
  createTracker: 'tracker-create/',
  getTrackers,
  getTracker: (userId: string, id: string) => `${getTrackers(userId)}${id}/`,
} as const;
