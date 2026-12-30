import { Package } from '../../interfaces/Package';
import { PackageDetailsItem } from '../../interfaces/PackageDetailsItem';

const HOUR_MS = 60 * 60 * 1000;

const getDateHoursAgo = (hours: number) =>
  new Date(Date.now() - hours * HOUR_MS).toISOString();

const getDetails = (
  hoursAgo: number,
  status: string,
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
    status: 'in_transit',
    createdAt: getDateHoursAgo(96),
    updatedAt: getDateHoursAgo(5),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(96, 'pre_transit', 'Shipment information received'),
      getDetails(72, 'in_transit', 'Picked up by the carrier', 'Leipzig'),
      getDetails(
        30,
        'in_transit',
        'Departed from the sorting center',
        'Leipzig',
      ),
      getDetails(5, 'in_transit', 'Arrived at the sorting center', 'Warsaw'),
    ],
  },
  {
    id: 'mock-2',
    userTitle: 'Headphones',
    trackingCode: '1Z999AA10123456784',
    carrier: 'UPS',
    status: 'out_for_delivery',
    createdAt: getDateHoursAgo(120),
    updatedAt: getDateHoursAgo(2),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(110, 'in_transit', 'Origin scan', 'Berlin'),
      getDetails(26, 'in_transit', 'Arrived at the facility', 'Minsk'),
      getDetails(2, 'out_for_delivery', 'Out for delivery', 'Minsk'),
    ],
  },
  {
    id: 'mock-3',
    userTitle: 'Birthday present',
    trackingCode: '449044304137821',
    carrier: 'FedEx',
    status: 'delivered',
    createdAt: getDateHoursAgo(240),
    updatedAt: getDateHoursAgo(48),
    isActive: false,
    userDeliveryMark: false,
    trackingDetails: [
      getDetails(230, 'in_transit', 'Picked up', 'Memphis'),
      getDetails(
        60,
        'out_for_delivery',
        'On the vehicle for delivery',
        'Minsk',
      ),
      getDetails(48, 'delivered', 'Delivered', 'Minsk'),
    ],
  },
  {
    id: 'mock-4',
    userTitle: 'Phone case',
    trackingCode: 'LP00512345678901',
    carrier: 'Cainiao',
    status: 'unknown',
    createdAt: getDateHoursAgo(1),
    updatedAt: getDateHoursAgo(1),
    isActive: true,
    userDeliveryMark: false,
    trackingDetails: [],
  },
];
