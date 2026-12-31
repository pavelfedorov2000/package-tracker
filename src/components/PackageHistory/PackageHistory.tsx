import { FlatList, Image, Pressable, Text, View } from 'react-native';

import { IMAGES } from '../../../assets/images';
import { PackageDetailsItem } from '../../interfaces/PackageDetailsItem';
import { globalStyle } from '../../styles/style';
import { DeliveryButton } from '../DeliveryButton';
import { HistoryItem } from '../HistoryItem';

import { styles } from './PackageHistory.styles';

interface Props {
  expanded: boolean;
  onPressDeliveryButton: () => void;
  delivered: boolean;
  onPress: () => void;
  history: PackageDetailsItem[];
}

export const PackageHistory = ({
  expanded,
  delivered,
  onPress,
  history,
  onPressDeliveryButton,
}: Props) => {
  const isFadeVisible = history.length > 3;

  return (
    <View style={expanded && styles.historyExpanded}>
      <Pressable onPress={onPress} style={styles.accordionTop}>
        <Text style={styles.title}>Package History</Text>
        <Image
          style={{
            ...globalStyle.icon,
            transform: [{ rotate: `${expanded ? '180deg' : '0deg'}` }],
          }}
          source={IMAGES.dropIcon}
        />
      </Pressable>
      <View style={expanded && styles.listWrapperExpanded}>
        {isFadeVisible && expanded && (
          <Image style={styles.listOpacity} source={IMAGES.bottomOpacity} />
        )}
        {expanded && (
          <FlatList
            style={styles.list}
            contentContainerStyle={isFadeVisible && styles.listContentFaded}
            data={history}
            renderItem={({ item, index }) => (
              <View>
                {history.length > 1 && index !== history.length - 1 && (
                  <View style={styles.line} />
                )}
                <HistoryItem {...item} />
              </View>
            )}
          />
        )}
      </View>
      <DeliveryButton delivered={delivered} onPress={onPressDeliveryButton} />
    </View>
  );
};
