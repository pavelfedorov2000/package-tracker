import { useEffect, useState } from 'react';

import { useCarriers } from '@entities/carrier';
import { getCarriersByTitle } from '../../lib';

export const useCarrierSearch = () => {
  const { carriers, isLoading, fetchCarriers } = useCarriers();
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchCarriers();
  }, [fetchCarriers]);

  return {
    foundCarriers: getCarriersByTitle(carriers, searchText),
    isLoading,
    searchText,
    setSearchText,
  };
};
