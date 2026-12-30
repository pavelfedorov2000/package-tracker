export const API_CONFIG = {
  baseURL: 'https://api.packagetracker-staging.alignedcode.com/api/v1/',
  // The staging API no longer exists, so requests are answered by src/services/mocks.
  // Set to false to send them to baseURL.
  isMocked: true,
};
