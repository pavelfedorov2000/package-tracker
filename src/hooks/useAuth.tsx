import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
import { getToken, signUp } from '../services/ApiService';
import { Storage } from '../enum/storage';
import { useBooleanState } from './useBooleanState';

export const useAuth = () => {
  const [isAuthFinished, { setIsTrue: finishAuth }] = useBooleanState();

  useEffect(() => {
    const login = async () => {
      try {
        let uuid: string;
        const fetchedUUID = await AsyncStorage.getItem(Storage.SecureDeviceId);

        if (!fetchedUUID) {
          uuid = uuidv4();
          await signUp(uuid);
          await AsyncStorage.setItem(
            Storage.SecureDeviceId,
            JSON.stringify(uuid),
          );
        } else {
          uuid = JSON.parse(fetchedUUID);
        }
        await getToken(uuid);
      } catch (error) {
        console.error('Unable to log in:', error);
      } finally {
        finishAuth();
      }
    };
    login();
  }, []);

  return { isAuthFinished };
};
