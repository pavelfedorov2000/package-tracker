import {
  STATUS_FILTERS,
  TPackage,
  TRACKING_STATUS_GROUPS,
  TStatusFilter,
} from '../model';

export const getPackagesByStatus = (
  packages: TPackage[],
  filter: TStatusFilter,
) =>
  filter === STATUS_FILTERS.all
    ? packages
    : packages.filter(
        ({ status }) => TRACKING_STATUS_GROUPS[status] === filter,
      );

export const getPackagesByTitle = (packages: TPackage[], title: string) =>
  packages.filter(({ userTitle = '' }) =>
    userTitle.toUpperCase().includes(title.toUpperCase()),
  );
