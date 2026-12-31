import { Image, Pressable, Text } from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { TCarrier } from '@entities/carrier';
import { useActions } from '../../hooks/useActions';

import { styles } from './Carrier.styles';

export const Carrier = ({ title, readable, logo, siteUrl }: TCarrier) => {
  const navigation = useNavigation();
  const { addCarrier } = useActions();

  const onAddCarrier = () => {
    addCarrier({
      title,
      readable,
      logo,
      siteUrl,
    });
    navigation.goBack();
  };

  return (
    <Pressable onPress={onAddCarrier} style={styles.card}>
      <Image
        style={styles.logo}
        source={{
          uri: logo,
        }}
      />
      <Text style={styles.title}>{readable}</Text>
    </Pressable>
  );
};
