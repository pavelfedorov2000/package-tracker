import * as CarriersActionCreators from './carriers';
import * as PackageActionCreators from './package';
import * as PackagesActionCreators from './packages';

export default {
  ...PackageActionCreators,
  ...PackagesActionCreators,
  ...CarriersActionCreators,
};
