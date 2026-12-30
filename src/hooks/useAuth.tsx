import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
import { getToken, getUserId, signUp } from '../services/ApiService';
import { STORAGE_KEYS } from '../constants/storageKeys';
import { useBooleanState } from './useBooleanState';
import { logEntity } from '../utils/debugEntities';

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
