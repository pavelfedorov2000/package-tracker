import {
  View,
  Text,
  Image,
  Pressable,
  ImageSourcePropType,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { BackButton } from '../BackButton';
import { globalStyle } from '../../styles/style';
import { styles } from './Header.styles';

interface ButtonIcon {
  icon: ImageSourcePropType;
  onPress?: () => void;
}

interface Props {
  title: string;
  buttonIcons?: ButtonIcon[];
  textButton?: string;
  onPressTextButton?: () => void;
}

export const Header = ({
  title,
  buttonIcons,
  textButton,
  onPressTextButton,
}: Props) => {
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
