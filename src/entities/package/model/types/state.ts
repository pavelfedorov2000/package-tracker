import { TPackage } from './package';

export type TPackagesState = {
  packages: TPackage[];
  isLoading: boolean;
  error?: string;
};

export type TPackagesRootState = {
  packages: TPackagesState;
};
