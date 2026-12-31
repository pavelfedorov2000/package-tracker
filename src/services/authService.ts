import { API_ENDPOINTS, apiClient, setAccessToken } from '@shared/api';

export const signUp = async (secureId: string) => {
  await apiClient.post(API_ENDPOINTS.users, {
    username: secureId,
    password: secureId,
  });
};

export const logIn = async (secureId: string) => {
  const { data } = await apiClient.post<{ token: string }>(
    API_ENDPOINTS.token,
    {
      username: secureId,
      password: secureId,
    },
  );

  await setAccessToken(data.token);
};
