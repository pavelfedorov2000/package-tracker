import {
    View,
    StyleSheet,
    Text,
    Image,
    Pressable,
    ImageSourcePropType
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BackButton } from './BackButton';
import { Offsets } from '../enum/theme/offset';
import { Colors } from '../enum/theme/color';
import { globalStyle } from '../styles/style';
import { FontSizeValue } from '../enum/theme/fontSize';
import { useNavigation } from '@react-navigation/native';

interface ButtonIcon {
    icon: ImageSourcePropType;
    onPress?: (visible: boolean) => void;
}

interface Props {
    title: string;
    buttonIcons?: ButtonIcon[];
    textButton?: string;
    onPressTextButton?: (visible: boolean) => void;
}

export const Header = ({ title, buttonIcons, textButton, onPressTextButton }: Props) => {
    const navigation = useNavigation();

    return (
        <SafeAreaView edges={['top']} style={styles.wrapper}>
            <BackButton onPress={() => navigation.goBack()} />
            <Text style={styles.title}>{title}</Text>
            <View style={styles.buttonIconsWrapper}>
                {buttonIcons?.map(item => (
                    <Pressable onPress={item.onPress ?? null} key={item.icon.toString()} style={styles.buttonIcon}>
                        <Image style={globalStyle.icon} source={item.icon} />
                    </Pressable>
                ))}

                {textButton ?
                    <Pressable onPress={onPressTextButton}>
                        <Text style={styles.textButton}>{textButton}</Text>
                    </Pressable>
                    : null
                }
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    wrapper: {
        ...globalStyle.flexRowCenter,
        marginHorizontal: -Offsets.L
    },
    title: {
        flex: 2.5,
        paddingVertical: Offsets.S,
        paddingHorizontal: Offsets.S,
        fontWeight: 'bold',
        fontSize: FontSizeValue.M,
        lineHeight: 22,
        letterpacing: -0.408,
        color: Colors.BLACK,
        textAlign: 'center'
    },
    buttonIconsWrapper: {
        flex: 1.25,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingRight: Offsets.L
    },
    buttonIcon: {
        marginLeft: Offsets.L
    },
    textButton: {
        fontSize: FontSizeValue.M,
        fontWeight: 'bold',
        color: Colors.VIOLET
    }
});
