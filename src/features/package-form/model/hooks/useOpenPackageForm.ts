import { useNavigation } from '@react-navigation/native';

import { usePackageFormActions } from './usePackageFormActions';

import { SCREENS, TNavigation } from '@shared/routes';

/** Opens the screen for adding a package with an empty form. */
export const useOpenPackageForm = () => {
  const navigation = useNavigation<TNavigation>();
  const { resetPackageForm } = usePackageFormActions();

  return () => {
    resetPackageForm();
    navigation.navigate(SCREENS.addPackage);
  };
};
