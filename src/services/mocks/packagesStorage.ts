import AsyncStorage from '@react-native-async-storage/async-storage';

import { TPackage } from '@entities/package';
import { MOCK_PACKAGES_STORAGE_KEY } from './constants';
import { getInitialPackages } from './packages';

export const savePackages = (packages: TPackage[]) =>
  AsyncStorage.setItem(MOCK_PACKAGES_STORAGE_KEY, JSON.stringify(packages));

export const getPackages = async (): Promise<TPackage[]> => {
  const savedPackages = await AsyncStorage.getItem(MOCK_PACKAGES_STORAGE_KEY);

  if (savedPackages) {
    return JSON.parse(savedPackages);
  }

  const initialPackages = getInitialPackages();
  await savePackages(initialPackages);
  return initialPackages;
};
