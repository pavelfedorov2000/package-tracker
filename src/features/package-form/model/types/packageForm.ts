import { TCarrier } from '@entities/carrier';

export type TPackageFormState = {
  trackingCode: string;
  carrier: TCarrier;
  userTitle: string;
};

export type TPackageFormRootState = {
  packageForm: TPackageFormState;
};
