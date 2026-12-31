import * as PackageActionCreators from './package';
import * as PackagesActionCreators from './packages';

export default {
  ...PackageActionCreators,
  ...PackagesActionCreators,
};
