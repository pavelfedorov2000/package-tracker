import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-get-random-values';
import { v4 as uuidv4 } from 'uuid';
import { useEffect } from 'react';
import { getToken, signUp } from '../services/ApiService';
import { Storage } from '../enum/storage';

export const useAuth = () => {
  useEffect(() => {
    const login = async () => {
      let uuid: string;
      const fetchedUUID = await AsyncStorage.getItem(Storage.SecureDeviceId);

      if (!fetchedUUID) {
        uuid = uuidv4();
        await AsyncStorage.setItem(
          Storage.SecureDeviceId,
          JSON.stringify(uuid),
        );
        await signUp(uuid);
      } else {
        uuid = JSON.parse(fetchedUUID);
      }
      await getToken(uuid);
    };
    login();
  }, []);
};
