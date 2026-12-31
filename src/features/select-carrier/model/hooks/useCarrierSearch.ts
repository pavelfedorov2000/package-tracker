import { useEffect, useState } from 'react';

import { useCarriers } from '@entities/carrier';

import { getItemsByText } from '@shared/lib';

export const useCarrierSearch = () => {
  const { carriers, isLoading, fetchCarriers } = useCarriers();
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchCarriers();
  }, [fetchCarriers]);

  return {
    foundCarriers: getItemsByText(
      carriers,
      searchText,
      ({ readable }) => readable,
    ),
    isLoading,
    searchText,
    setSearchText,
  };
};
