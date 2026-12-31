import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

import { STORAGE_KEYS } from '../constants/storageKeys';
import { getToken, getUserId, signUp } from '../services/ApiService';
import { logEntity } from '../utils/debugEntities';
import { useBooleanState } from './useBooleanState';

import 'react-native-get-random-values';

export const useAuth = () => {
  const [isAuthFinished, { setIsTrue: finishAuth }] = useBooleanState();

  useEffect(() => {
    const login = async () => {
      try {
        let uuid: string;
        const fetchedUUID = await AsyncStorage.getItem(
          STORAGE_KEYS.secureDeviceId,
        );

        if (!fetchedUUID) {
          uuid = uuidv4();
          await signUp(uuid);
          await AsyncStorage.setItem(
            STORAGE_KEYS.secureDeviceId,
            JSON.stringify(uuid),
          );
        } else {
          uuid = JSON.parse(fetchedUUID);
        }
        await getToken(uuid);
        logEntity('user', { id: await getUserId() });
      } catch (error) {
        console.error('Unable to log in:', error);
      } finally {
        finishAuth();
      }
    };
    login();
  }, [finishAuth]);

  return { isAuthFinished };
};
