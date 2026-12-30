import { StyleSheet, Text, View, Modal, Pressable } from 'react-native';
import { BorderRadiuses } from '../enum/theme/borderRadius';
import { Colors } from '../enum/theme/color';
import { FontSizeValue } from '../enum/theme/fontSize';
import { Offsets } from '../enum/theme/offset';

export interface Props {
    title: string;
    subtitle: string;
    actionButtonText: string;
    isVisible: boolean;
    setIsVisible: (visible: boolean) => void;
    handleActionButtonPress: () => void;
}

export const Popup = ({ isVisible, setIsVisible, title, subtitle, actionButtonText, handleActionButtonPress }: Props) => {
    return (
        <Modal transparent animationType='fade' visible={isVisible}>
            <View style={styles.background}>
                <View style={styles.modal}>
                    <View style={styles.textView}>
                        <Text style={styles.title}>{title}</Text>
                        <Text style={{ ...styles.title, marginBottom: Offsets.XXXS }}>{subtitle}?</Text>
                        <Text style={styles.subTitle}>This action is irreversible</Text>
                    </View>
                    <View style={styles.buttonView}>
                        <Pressable
                            style={styles.cancelButton}
                            onPress={() => setIsVisible(false)}
                        >
                            <Text style={styles.buttonText}>Cancel</Text>
                        </Pressable>
                        <Pressable style={styles.actionButton} onPress={handleActionButtonPress}>
                            <Text style={{ ...styles.buttonText, fontWeight: '600', }}>{actionButtonText}</Text>
                        </Pressable>
                    </View>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    background: {
        flex: 1,
        backgroundColor: Colors.BACKGROUND_COLOR_GRAY_OPACITY50,
        alignItems: 'center',
    },
    modal: {
        width: 270,
        marginTop: 240,
        backgroundColor: Colors.WHITE,
        borderRadius: BorderRadiuses.Alert,
    },
    textView: {
        alignItems: 'center',
        padding: Offsets.L,
    },
    title: {
        fontWeight: '600',
        fontSize: FontSizeValue.M,
        lineHeight: 22,
        letterSpacing: -0.41,
        color: Colors.BLACK,
    },
    subTitle: {
        fontWeight: '400',
        fontsize: FontSizeValue.XS,
        lineHeight: 20,
        letterSpacing: -0.08,
    },
    buttonView: {
        width: '100%',
        flexDirection: 'row',
    },
    actionButton: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        borderTopWidth: 0.5,
        borderTopColor: Colors.GRAY_LIGHT,
        borderLeftWidth: 0.5,
        borderLeftColor: Colors.GRAY_LIGHT,
        borderBottomRightRadius: 14,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        fontWeight: '400',
        borderTopWidth: 0.5,
        borderTopColor: Colors.GRAY_LIGHT,
        borderBottomLeftRadius: BorderRadiuses.Alert,
    },
    buttonText: {
        fontSize: FontSizeValue.M,
        lineHeight: 22,
        letterSpacing: -0.41,
        color: Colors.VIOLET,
    },
});
