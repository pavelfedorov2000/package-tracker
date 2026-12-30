import { StyleSheet, TextInput } from 'react-native';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
import { useBooleanState } from '../hooks/useBooleanState';
import { useTypedSelector } from '../hooks/useTypedSelector';
import { globalStyle } from '../styles/style';

interface Props {
    onChange: (text: string) => void;
    value?: string | number;
    placeholder?: string;
    placeholderTextColor?: string;
    isScanned?: boolean;
}

export const InputField = ({
    onChange,
    placeholder,
    placeholderTextColor,
    value,
    isScanned,
}: Props) => {
    const { scanData } = useTypedSelector((state) => state.scannerReducer);
    const [isFocused, { setIsTrue: handleFocus, setIsFalse: handleBlur }] = useBooleanState();

    return (
        <TextInput
            style={isFocused ? styles.focusedInput : styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
            showSoftInputOnFocus={true}
            placeholder={placeholder}
            placeholderTextColor={placeholderTextColor}
            onChangeText={(text) => onChange(text)}
            value={isScanned && scanData ? scanData.value : value}
            autoCapitalize='none'
        />
    );
};

const inputStyles = {
    ...globalStyle.searchInput,
    flexGrow: 1,
    paddingVertical: Offsets.M,
    paddingLeft: Offsets.L,
    paddingRight: 48,
    height: 46
};

const styles = StyleSheet.create({
    input: {
        ...inputStyles
    },
    focusedInput: {
        ...inputStyles,
        borderColor: Colors.BLACK,
    }
});