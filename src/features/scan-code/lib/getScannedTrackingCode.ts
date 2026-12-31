const getPayloadCode = (data: string): unknown => {
  try {
    const payload = JSON.parse(data);
    return payload?.value ?? payload?.number;
  } catch {
    return undefined;
  }
};

/** Supports both plain barcodes and QR codes with a `{ "value": "..." }` payload. */
export const getScannedTrackingCode = (data: string) =>
  String(getPayloadCode(data) ?? data).trim();
