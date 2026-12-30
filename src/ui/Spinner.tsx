import {
    View,
    Text,
    StyleSheet,
    ActivityIndicator
} from 'react-native';

export const Spinner = () => {
    return (
        <View style={styles.loading}>
            <ActivityIndicator size='large' />
            <Text style={styles.loadingText}>Loading...</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    loadingText: {
        marginTop: 15,
    },
});