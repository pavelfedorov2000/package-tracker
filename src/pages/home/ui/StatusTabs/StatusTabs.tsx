import { Text, TouchableOpacity, View } from 'react-native';

import { STATUS_TABS } from './constants';
import { TStatusTabsProps } from './StatusTabs.props';

import { styles } from './StatusTabs.styles';

export const StatusTabs = ({ activeStatus, onChange }: TStatusTabsProps) => {
  return (
    <View style={styles.container}>
      <View style={styles.list}>
        {STATUS_TABS.map((status, index) => {
          const isActive = status === activeStatus;

          return (
            <TouchableOpacity
              style={[
                styles.tab,
                isActive && styles.activeTab,
                index === 0 && styles.firstTab,
              ]}
              onPress={() => onChange(status)}
              key={status}
            >
              <Text style={[styles.text, isActive && styles.activeText]}>
                {status}
              </Text>
              <View style={styles.separator} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
};
