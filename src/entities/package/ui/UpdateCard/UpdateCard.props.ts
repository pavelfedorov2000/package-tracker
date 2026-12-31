import { TTrackingDetail } from '../../model';

export type TUpdateCardProps = Pick<
  TTrackingDetail,
  'message' | 'trackingLocation' | 'datetime'
>;
