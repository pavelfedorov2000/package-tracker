import { SCREENS, TScreenProps } from '@shared/routes';

export type THomeHeaderProps = Pick<
  TScreenProps<typeof SCREENS.home>,
  'navigation'
>;
