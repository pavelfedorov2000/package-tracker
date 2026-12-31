import { Image, Pressable, Text, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BackButton } from '../BackButton';
import { THeaderProps } from './Header.props';

import { globalStyle } from '@shared/styles';
import { styles } from './Header.styles';

export const Header = ({
  title,
  buttonIcons,
  textButton,
  onPressTextButton,
}: THeaderProps) => {
  const navigation = useNavigation();

  return (
    <SafeAreaView edges={['top']} style={styles.wrapper}>
      <BackButton onPress={() => navigation.goBack()} />
      <Text style={styles.title}>{title}</Text>
      <View style={styles.buttonIconsWrapper}>
        {buttonIcons?.map((item) => (
          <Pressable
            onPress={item.onPress}
            key={item.icon.toString()}
            style={styles.buttonIcon}
          >
            <Image style={globalStyle.icon} source={item.icon} />
          </Pressable>
        ))}

        {Boolean(textButton) && (
          <Pressable onPress={onPressTextButton}>
            <Text style={styles.textButton}>{textButton}</Text>
          </Pressable>
        )}
      </View>
    </SafeAreaView>
  );
};
