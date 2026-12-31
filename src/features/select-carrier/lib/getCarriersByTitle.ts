import { TCarrier } from '@entities/carrier';

export const getCarriersByTitle = (carriers: TCarrier[], searchText: string) =>
  carriers.filter(({ title }) =>
    title.toUpperCase().includes(searchText.toUpperCase()),
  );
