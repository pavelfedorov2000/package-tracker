export const CREATE_PACKAGE_MESSAGES = {
  success: 'Package added',
  error: 'Unable to add the package. Please try again later',
  duplicate: 'This tracking code is already added',
  unsupportedCarrier:
    'This carrier is not supported. Check the carrier and try again',
} as const;

/** Text of the API error, there is no separate error code. */
export const UNSUPPORTED_CARRIER_ERROR =
  'Failed to get tracker data about package: The carrier you have provided is not supported by EasyPost. Please confirm the carrier is entered correctly and is currently supported.';
