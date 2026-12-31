/** Carrier as the API returns it: the code comes in the `string` field. */
export type TCarrierResponse = {
  string: string;
  readable: string;
  logo: string;
  siteUrl: string;
};
