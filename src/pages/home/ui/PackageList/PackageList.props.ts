import { FlatListProps } from 'react-native';

import { TPackage } from '@entities/package';

export type TPackageListProps = Pick<
  FlatListProps<TPackage>,
  'refreshControl'
> & {
  packages: TPackage[];
  onPressPackage: (id: string) => void;
};
