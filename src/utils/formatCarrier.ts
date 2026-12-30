import { Carrier } from '../interfaces/Carrier';
import { Package } from '../interfaces/Package';

export const formatCarrier = (
  carriers: Carrier[] | undefined,
  item: Package,
) => {
  return carriers?.find(
    (carrier) => carrier.title.toLowerCase() === item.carrier?.toLowerCase(),
  )?.readable;
};
