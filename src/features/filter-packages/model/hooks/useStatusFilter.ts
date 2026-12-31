import { useMemo, useState } from 'react';

import {
  getPackagesByStatus,
  STATUS_FILTERS,
  TPackage,
  TStatusFilter,
} from '@entities/package';

export const useStatusFilter = (packages: TPackage[]) => {
  const [status, setStatus] = useState<TStatusFilter>(STATUS_FILTERS.all);

  const filteredPackages = useMemo(
    () => getPackagesByStatus(packages, status),
    [packages, status],
  );

  return { status, setStatus, filteredPackages };
};
