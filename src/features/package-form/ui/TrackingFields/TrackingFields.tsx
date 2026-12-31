import { Image, Pressable, Text, View } from 'react-native';

import { CARRIER_PLACEHOLDER } from '@entities/carrier';
import { usePackageForm, usePackageFormActions } from '../../model';
import { TRACKING_FIELDS_TEXTS } from './constants';
import { TTrackingFieldsProps } from './TrackingFields.props';

import { InputField } from '@shared/ui';
import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './TrackingFields.styles';

export const TrackingFields = ({
  onPressScan,
  onPressCarrier,
}: TTrackingFieldsProps) => {
  const { trackingCode, carrier } = usePackageForm();
  const { setTrackingCode } = usePackageFormActions();

  return (
    <View>
      <View style={styles.field}>
        <InputField
          placeholder={TRACKING_FIELDS_TEXTS.trackingCodePlaceholder}
          onChange={setTrackingCode}
          value={trackingCode}
        />
        <Pressable style={styles.iconButton} onPress={onPressScan}>
          <Image style={globalStyle.icon} source={IMAGES.scanIcon} />
        </Pressable>
      </View>
      <Pressable style={styles.field} onPress={onPressCarrier}>
        {carrier.readable !== CARRIER_PLACEHOLDER.readable && (
          <Image style={styles.carrierIcon} source={{ uri: carrier.logo }} />
        )}
        <Text style={styles.textField}>{carrier.readable}</Text>
        <View style={styles.iconButton}>
          <Image style={globalStyle.arrowIcon} source={IMAGES.nextIcon} />
        </View>
      </Pressable>
    </View>
  );
};
