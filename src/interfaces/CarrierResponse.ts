/** Carrier as the API returns it: the code comes in the `string` field. */
export interface CarrierResponse {
  string: string;
  readable: string;
  logo: string;
  siteUrl: string;
}
