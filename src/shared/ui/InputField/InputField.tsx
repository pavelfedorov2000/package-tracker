import { TextInput } from 'react-native';

import { TInputFieldProps } from './InputField.props';

import { useBooleanState } from '@shared/hooks';

import { styles } from './InputField.styles';

export const InputField = ({ onChange, ...props }: TInputFieldProps) => {
  const [isFocused, { setIsTrue: handleFocus, setIsFalse: handleBlur }] =
    useBooleanState();

  return (
    <TextInput
      autoCapitalize='none'
      {...props}
      style={isFocused ? styles.focusedInput : styles.input}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onChangeText={onChange}
    />
  );
};
