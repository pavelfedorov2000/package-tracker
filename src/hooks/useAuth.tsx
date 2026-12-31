import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { v4 as uuidv4 } from 'uuid';

import { logIn, signUp } from '../services/authService';
import { logEntity } from '../utils/debugEntities';

import { useBooleanState } from '@shared/hooks';
import { getUserId } from '@shared/api';
import { STORAGE_KEYS } from '@shared/constants';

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
        await logIn(uuid);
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
