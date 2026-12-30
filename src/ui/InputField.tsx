import { useState } from 'react';
import { StyleSheet, TextInput } from 'react-native';
import { Colors } from '../enum/theme/color';
import { Offsets } from '../enum/theme/offset';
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
    const [focused, setFocused] = useState(false);

    const handleFocus = (): void => {
        setFocused(true);
    };

    const handleBlur = (): void => {
        setFocused(false);
    };

    return (
        <TextInput
            style={focused ? styles.focusedInput : styles.input}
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