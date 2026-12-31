import { ReactNode } from 'react';

import { TTrackingDetail } from '../../model';

export type TPackageHistoryProps = {
  history: TTrackingDetail[];
  isExpanded: boolean;
  onToggle: () => void;
  /** Actions with the package, e.g. the button that marks it as delivered */
  actionsSlot?: ReactNode;
};
