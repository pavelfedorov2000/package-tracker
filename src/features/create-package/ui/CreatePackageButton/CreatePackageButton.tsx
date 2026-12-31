import { Text, TouchableOpacity } from 'react-native';

import { CARRIER_PLACEHOLDER } from '@entities/carrier';
import { useCreatePackage } from '../../model';
import { TCreatePackageButtonProps } from './CreatePackageButton.props';

import { styles } from './CreatePackageButton.styles';

export const CreatePackageButton = ({
  trackingCode,
  carrier,
  userTitle,
  onSuccess,
}: TCreatePackageButtonProps) => {
  const { isSubmitting, submitPackage } = useCreatePackage(onSuccess);
  const isDisabled =
    isSubmitting ||
    !trackingCode ||
    carrier.readable === CARRIER_PLACEHOLDER.readable ||
    !userTitle;

  return (
    <TouchableOpacity
      onPress={() =>
        submitPackage({ trackingCode, carrier: carrier.readable, userTitle })
      }
      style={[styles.button, isDisabled && styles.buttonDisabled]}
      disabled={isDisabled}
    >
      <Text style={styles.text}>Add</Text>
    </TouchableOpacity>
  );
};
