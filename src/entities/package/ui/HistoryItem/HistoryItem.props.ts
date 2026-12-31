import { TTrackingDetail } from '../../model';

export type THistoryItemProps = Pick<
  TTrackingDetail,
  'message' | 'trackingLocation' | 'datetime'
>;
