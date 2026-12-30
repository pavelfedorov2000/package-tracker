import * as ScannerActionCreators from './scanner';
import * as PackageActionCreators from './package';
import * as PackagesActionCreators from './packages';
import * as CarriersActionCreators from './carriers';

export default {
    ...ScannerActionCreators,
    ...PackageActionCreators,
    ...PackagesActionCreators,
    ...CarriersActionCreators
}
