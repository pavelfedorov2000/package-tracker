import { useSelector } from 'react-redux';

import { TPackageFormRootState } from '../types';

export const usePackageForm = () =>
  useSelector((state: TPackageFormRootState) => state.packageForm);
