import { TextInput } from 'react-native';

import { useBooleanState } from '../../hooks/useBooleanState';

import { styles } from './InputField.styles';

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
  const [isFocused, { setIsTrue: handleFocus, setIsFalse: handleBlur }] =
    useBooleanState();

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
