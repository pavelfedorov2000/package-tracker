import { Image, Pressable, Text } from 'react-native';

import { TCarrierItemProps } from './CarrierItem.props';

import { styles } from './CarrierItem.styles';

export const CarrierItem = ({ carrier, onSelect }: TCarrierItemProps) => {
  return (
    <Pressable onPress={() => onSelect(carrier)} style={styles.card}>
      <Image style={styles.logo} source={{ uri: carrier.logo }} />
      <Text style={styles.title}>{carrier.readable}</Text>
    </Pressable>
  );
};
