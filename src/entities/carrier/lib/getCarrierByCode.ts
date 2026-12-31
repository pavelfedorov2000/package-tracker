import { TCarrier } from '../model';

/** The API returns only the carrier code (`title`) with a package. */
export const getCarrierByCode = (carriers: TCarrier[], code?: string) =>
  carriers.find(({ title }) => title.toLowerCase() === code?.toLowerCase());
