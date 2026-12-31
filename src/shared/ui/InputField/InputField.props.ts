import { TextInputProps } from 'react-native';

export type TInputFieldProps = Omit<TextInputProps, 'onChange' | 'style'> & {
  onChange: (text: string) => void;
};
