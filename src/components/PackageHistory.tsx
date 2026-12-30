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
  updatesNotifyVisible: boolean;
}

const BASE_LIST_HEIGHT = 170;

const getListHeight = (delivered: boolean, updatesNotifyVisible: boolean) => {
  if (!delivered) {
    return !updatesNotifyVisible
      ? BASE_LIST_HEIGHT - globalStyle.notifyButton.height
      : BASE_LIST_HEIGHT - globalStyle.updateCard.height;
  }

  return BASE_LIST_HEIGHT + globalStyle.notifyButton.height;
};

export const PackageHistory = ({
  expanded,
  delivered,
  onPress,
  history,
  updatesNotifyVisible,
  onPressDeliveryButton,
}: Props) => {
  return (
    <View style={styles.history}>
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
      <View style={styles.listWrapper}>
        {history.length > 3 && expanded ? (
          <Image style={styles.listOpacity} source={IMAGES.bottomOpacity} />
        ) : null}
        {expanded ? (
          <FlatList
            style={{
              maxHeight: getListHeight(delivered, updatesNotifyVisible),
            }}
            data={history}
            renderItem={({ item, index }) => (
              <View style={{ position: 'relative' }}>
                {history.length > 1 && index !== history.length - 1 ? (
                  <View style={styles.line}></View>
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
  history: {
    flexGrow: 1,
  },
  listWrapper: {
    flexGrow: 1,
    position: 'relative',
    marginBottom: 'auto',
  },
  listOpacity: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    width: '100%',
    height: 60,
    marginBottom: 'auto',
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
