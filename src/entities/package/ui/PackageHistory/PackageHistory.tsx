import { FlatList, Image, Pressable, Text, View } from 'react-native';

import { HistoryItem } from '../HistoryItem';
import { PACKAGE_HISTORY_TEXTS } from './constants';
import { TPackageHistoryProps } from './PackageHistory.props';

import { IMAGES } from '@shared/assets';

import { globalStyle } from '@shared/styles';
import { styles } from './PackageHistory.styles';

export const PackageHistory = ({
  history,
  isExpanded,
  onToggle,
  actionsSlot,
}: TPackageHistoryProps) => {
  const isFadeVisible = history.length > 3;

  return (
    <View style={isExpanded && styles.historyExpanded}>
      <Pressable onPress={onToggle} style={styles.accordionTop}>
        <Text style={styles.title}>{PACKAGE_HISTORY_TEXTS.title}</Text>
        <Image
          style={{
            ...globalStyle.icon,
            transform: [{ rotate: `${isExpanded ? '180deg' : '0deg'}` }],
          }}
          source={IMAGES.dropIcon}
        />
      </Pressable>
      <View style={isExpanded && styles.listWrapperExpanded}>
        {isFadeVisible && isExpanded && (
          <Image style={styles.listOpacity} source={IMAGES.bottomOpacity} />
        )}
        {isExpanded && (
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
      {actionsSlot}
    </View>
  );
};
