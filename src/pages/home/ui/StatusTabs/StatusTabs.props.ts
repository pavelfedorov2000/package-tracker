import { TStatusFilter } from '@entities/package';

export type TStatusTabsProps = {
  activeStatus: TStatusFilter;
  onChange: (status: TStatusFilter) => void;
};
