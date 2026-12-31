import { ScrollViewProps } from 'react-native';

export type TEmptyPackagesProps = Pick<ScrollViewProps, 'refreshControl'> & {
  onPressAdd: () => void;
};
