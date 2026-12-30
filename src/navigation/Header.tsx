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
import { COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';
import { globalStyle } from '../styles/style';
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
        marginHorizontal: -OFFSETS.l
    },
    title: {
        flex: 2.5,
        paddingVertical: OFFSETS.s,
        paddingHorizontal: OFFSETS.s,
        fontWeight: 'bold',
        fontSize: FONT_SIZES.m,
        lineHeight: 22,
        letterpacing: -0.408,
        color: COLORS.black,
        textAlign: 'center'
    },
    buttonIconsWrapper: {
        flex: 1.25,
        flexDirection: 'row',
        justifyContent: 'flex-end',
        paddingRight: OFFSETS.l
    },
    buttonIcon: {
        marginLeft: OFFSETS.l
    },
    textButton: {
        fontSize: FONT_SIZES.m,
        fontWeight: 'bold',
        color: COLORS.violet
    }
});
