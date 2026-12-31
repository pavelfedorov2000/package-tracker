import { TCarrier } from '@entities/carrier';

export type TCreatePackageButtonProps = {
  trackingCode: string;
  carrier: TCarrier;
  userTitle: string;
  onSuccess: () => void;
};
