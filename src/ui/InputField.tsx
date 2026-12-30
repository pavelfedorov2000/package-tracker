import { StyleSheet, TextInput } from 'react-native';
import { COLORS, OFFSETS } from '../constants/theme';
import { useBooleanState } from '../hooks/useBooleanState';
import { globalStyle } from '../styles/style';

interface Props {
    onChange: (text: string) => void;
    value?: string;
    placeholder?: string;
    placeholderTextColor?: string;
}

export const InputField = ({
    onChange,
    placeholder,
    placeholderTextColor,
    value,
}: Props) => {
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
            value={value}
            autoCapitalize='none'
        />
    );
};

const inputStyles = {
    ...globalStyle.searchInput,
    flexGrow: 1,
    paddingVertical: OFFSETS.m,
    paddingLeft: OFFSETS.l,
    paddingRight: 48,
    height: 46
};

const styles = StyleSheet.create({
    input: {
        ...inputStyles
    },
    focusedInput: {
        ...inputStyles,
        borderColor: COLORS.black,
    }
});