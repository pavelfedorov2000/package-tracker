import {
  View,
  Text,
  Pressable,
  Image,
  StyleSheet,
  FlatList,
} from 'react-native';
import { ICON_SIZE, IMAGES } from '../../assets/images';
import { HistoryItem } from './HistoryItem';
import { COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';
import { PackageDetailsItem } from '../interfaces/PackageDetailsItem';
import { globalStyle } from '../styles/style';
import { DeliveryButton } from './DeliveryButton';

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
        {isFadeVisible && expanded ? (
          <Image style={styles.listOpacity} source={IMAGES.bottomOpacity} />
        ) : null}
        {expanded ? (
          <FlatList
            style={styles.list}
            contentContainerStyle={isFadeVisible && styles.listContentFaded}
            data={history}
            renderItem={({ item, index }) => (
              <View>
                {history.length > 1 && index !== history.length - 1 ? (
                  <View style={styles.line} />
                ) : null}
                <HistoryItem {...item} />
              </View>
            )}
          />
        ) : null}
      </View>
      <DeliveryButton delivered={delivered} onPress={onPressDeliveryButton} />
    </View>
  );
};

const styles = StyleSheet.create({
  title: {
    flexGrow: 1,
    paddingRight: OFFSETS.s,
    fontSize: FONT_SIZES.xxs,
    lineHeight: 18,
    fontWeight: '500',
    letterSpacing: -0.08,
    textTransform: 'uppercase',
    color: COLORS.gray,
  },
  accordionTop: {
    ...globalStyle.flexRowCenter,
    paddingBottom: 7,
  },
  historyExpanded: {
    flex: 1,
  },
  listWrapperExpanded: {
    flex: 1,
  },
  list: {
    flex: 1,
  },
  // Lets the last item scroll out from under the fade
  listContentFaded: {
    paddingBottom: 40,
  },
  listOpacity: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    width: '100%',
    height: 60,
    pointerEvents: 'none',
  },
  line: {
    position: 'absolute',
    top: OFFSETS.xs + ICON_SIZE - 3,
    bottom: -OFFSETS.xs - 3,
    left: ICON_SIZE / 2 - 1,
    width: 2,
    zIndex: 1,
    backgroundColor: COLORS.violet,
  },
});
