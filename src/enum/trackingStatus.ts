import { IMAGES } from "../../assets/images";

export enum TrackingStatus {
    PreTransit = 'pre_transit',
    InTransit = 'in_transit',
    OutOfDelivery = 'out_of_delivery',
    Delivered = 'delivered',
    ReturnToSender = 'return_to_sender',
    Failure = 'failure',
    Unknown = 'unknown',
}

export const TrackingStatusIcons = {
    [TrackingStatus.PreTransit]: IMAGES.waitingIcon,
    [TrackingStatus.InTransit]: IMAGES.shippingIcon,
    [TrackingStatus.Delivered]: IMAGES.deliveredIcon
}

export const TrackingStatusLabels = {
    [TrackingStatus.PreTransit]: 'We are waiting for updates from the carrier',
}
