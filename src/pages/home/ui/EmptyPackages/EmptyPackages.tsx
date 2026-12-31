import { Image, ScrollView, Text } from 'react-native';

import { EMPTY_PACKAGES_TEXTS } from './constants';
import { TEmptyPackagesProps } from './EmptyPackages.props';

import { MainButton } from '@shared/ui';
import { IMAGES } from '@shared/assets';

import { styles } from './EmptyPackages.styles';

export const EmptyPackages = ({
  refreshControl,
  onPressAdd,
}: TEmptyPackagesProps) => {
  return (
    <ScrollView
      contentContainerStyle={styles.content}
      refreshControl={refreshControl}
    >
      <Image style={styles.logo} source={IMAGES.logo} />
      <Text style={styles.text}>{EMPTY_PACKAGES_TEXTS.title}</Text>
      <Text style={styles.text}>{EMPTY_PACKAGES_TEXTS.description}</Text>
      <MainButton
        onPress={onPressAdd}
        title={EMPTY_PACKAGES_TEXTS.addShipment}
      />
    </ScrollView>
  );
};
