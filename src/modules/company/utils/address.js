import { ADDRESS_KEYS } from "../config/companies.config";

/** Returns { shipping_address: values.billing_address, ... } for every address part. */
export function billingToShipping(values) {
  return Object.fromEntries(
    ADDRESS_KEYS.map((key) => [`shipping_${key}`, values[`billing_${key}`] ?? ""]),
  );
}
