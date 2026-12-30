import {
  TRACKING_STATUSES,
  TTrackingStatus,
} from '../../constants/trackingStatuses';
import { Package } from '../../interfaces/Package';
import { PackageDetailsItem } from '../../interfaces/PackageDetailsItem';

const HOUR_MS = 60 * 60 * 1000;

const getDateHoursAgo = (hours: number) =>
  new Date(Date.now() - hours * HOUR_MS).toISOString();

const getDetails = (
  hoursAgo: number,
  status: TTrackingStatus,
  message: string,
  city: string | null = null,
): PackageDetailsItem => ({
  datetime: getDateHoursAgo(hoursAgo),
  status,
  message,
  trackingLocation: { city },
});

export const getInitialPackages = (): Package[] => [
  {
    id: 'mock-1',
    userTitle: 'Running shoes',
    trackingCode: 'JD014600003828392837',
    carrier: 'DHLExpress',
    status: TRACKING_STATUSES.inTransit,
    createdAt: getDateHoursAgo(96),
    updatedAt: getDateHoursAgo(5),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(
        96,
        TRACKING_STATUSES.preTransit,
        'Shipment information received',
      ),
      getDetails(
        72,
        TRACKING_STATUSES.inTransit,
        'Picked up by the carrier',
        'Leipzig',
      ),
      getDetails(
        30,
        TRACKING_STATUSES.inTransit,
        'Departed from the sorting center',
        'Leipzig',
      ),
      getDetails(
        5,
        TRACKING_STATUSES.inTransit,
        'Arrived at the sorting center',
        'Warsaw',
      ),
    ],
  },
  {
    id: 'mock-2',
    userTitle: 'Headphones',
    trackingCode: '1Z999AA10123456784',
    carrier: 'UPS',
    status: TRACKING_STATUSES.outForDelivery,
    createdAt: getDateHoursAgo(120),
    updatedAt: getDateHoursAgo(2),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(110, TRACKING_STATUSES.inTransit, 'Origin scan', 'Berlin'),
      getDetails(
        26,
        TRACKING_STATUSES.inTransit,
        'Arrived at the facility',
        'Minsk',
      ),
      getDetails(
        2,
        TRACKING_STATUSES.outForDelivery,
        'Out for delivery',
        'Minsk',
      ),
    ],
  },
  {
    id: 'mock-3',
    userTitle: 'Birthday present',
    trackingCode: '449044304137821',
    carrier: 'FedEx',
    status: TRACKING_STATUSES.delivered,
    createdAt: getDateHoursAgo(240),
    updatedAt: getDateHoursAgo(48),
    isActive: false,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(230, TRACKING_STATUSES.inTransit, 'Picked up', 'Memphis'),
      getDetails(
        60,
        TRACKING_STATUSES.outForDelivery,
        'On the vehicle for delivery',
        'Minsk',
      ),
      getDetails(48, TRACKING_STATUSES.delivered, 'Delivered', 'Minsk'),
    ],
  },
  {
    id: 'mock-4',
    userTitle: 'Phone case',
    trackingCode: 'LP00512345678901',
    carrier: 'Cainiao',
    status: TRACKING_STATUSES.unknown,
    createdAt: getDateHoursAgo(1),
    updatedAt: getDateHoursAgo(1),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [],
  },
];
