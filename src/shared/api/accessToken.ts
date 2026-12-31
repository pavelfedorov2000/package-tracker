import AsyncStorage from '@react-native-async-storage/async-storage';
import jwtDecode from 'jwt-decode';

import { STORAGE_KEYS } from '@shared/constants';

export const getAccessToken = () =>
  AsyncStorage.getItem(STORAGE_KEYS.accessToken);

export const setAccessToken = (token: string) =>
  AsyncStorage.setItem(STORAGE_KEYS.accessToken, token);

/** The id of the current user is stored in the payload of the access token. */
export const getUserId = async () => {
  const token = await getAccessToken();

  if (!token) {
    throw new Error('Access token is missing');
  }

  return jwtDecode<{ user_id: string }>(token).user_id;
};
