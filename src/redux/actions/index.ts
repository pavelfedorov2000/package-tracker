import * as PackageActionCreators from './package';
import * as PackagesActionCreators from './packages';
import * as CarriersActionCreators from './carriers';

export default {
    ...PackageActionCreators,
    ...PackagesActionCreators,
    ...CarriersActionCreators
}
