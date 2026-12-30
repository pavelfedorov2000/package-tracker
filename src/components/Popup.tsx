import { StyleSheet, Text, View, Modal, Pressable } from 'react-native';
import { BORDER_RADIUSES, COLORS, FONT_SIZES, OFFSETS } from '../constants/theme';

export interface Props {
    title: string;
    subtitle: string;
    actionButtonText: string;
    isVisible: boolean;
    onClose: () => void;
    handleActionButtonPress: () => void;
}

export const Popup = ({ isVisible, onClose, title, subtitle, actionButtonText, handleActionButtonPress }: Props) => {
    return (
        <Modal transparent animationType='fade' visible={isVisible}>
            <View style={styles.background}>
                <View style={styles.modal}>
                    <View style={styles.textView}>
                        <Text style={styles.title}>{title}</Text>
                        <Text style={{ ...styles.title, marginBottom: OFFSETS.xxxs }}>{subtitle}?</Text>
                        <Text style={styles.subTitle}>This action is irreversible</Text>
                    </View>
                    <View style={styles.buttonView}>
                        <Pressable
                            style={styles.cancelButton}
                            onPress={onClose}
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
        backgroundColor: COLORS.blackOpacity50,
        alignItems: 'center',
    },
    modal: {
        width: 270,
        marginTop: 240,
        backgroundColor: COLORS.white,
        borderRadius: BORDER_RADIUSES.alert,
    },
    textView: {
        alignItems: 'center',
        padding: OFFSETS.l,
    },
    title: {
        fontWeight: '600',
        fontSize: FONT_SIZES.m,
        lineHeight: 22,
        letterSpacing: -0.41,
        color: COLORS.black,
    },
    subTitle: {
        fontWeight: '400',
        fontsize: FONT_SIZES.xs,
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
        borderTopColor: COLORS.grayLight,
        borderLeftWidth: 0.5,
        borderLeftColor: COLORS.grayLight,
        borderBottomRightRadius: 14,
    },
    cancelButton: {
        flex: 1,
        paddingVertical: 11,
        alignItems: 'center',
        fontWeight: '400',
        borderTopWidth: 0.5,
        borderTopColor: COLORS.grayLight,
        borderBottomLeftRadius: BORDER_RADIUSES.alert,
    },
    buttonText: {
        fontSize: FONT_SIZES.m,
        lineHeight: 22,
        letterSpacing: -0.41,
        color: COLORS.violet,
    },
});
