import {
    Image,
    Pressable,
    StyleSheet
} from 'react-native';
import { IMAGES } from '../../assets/images';
import { globalStyle } from '../styles/style';

interface Props {
    onPress: () => void;
}

export const BackButton = ({ onPress }: Props) => {
    return (
        <Pressable style={styles.backButton} onPress={onPress}>
            <Image style={globalStyle.arrowIcon} source={IMAGES.backIcon} />
        </Pressable>
    );
};

const styles = StyleSheet.create({
    backButton: {
        flex: 1.25,
        height: 42,
        justifyContent: 'center',
        paddingLeft: 7,
    }
});
