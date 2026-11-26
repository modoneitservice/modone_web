import { httpClient } from "@/shared/services/httpClient";
import { toList, trimValues } from "@/shared/utils/api";
import {
  SUPPLIER_ENDPOINTS,
  SUPPLIER_MESSAGES,
} from "../config/suppliers.config";

/** Resolves with an array of suppliers. Throws on network failure or a non-2xx response. */
export async function getSuppliers({ signal } = {}) {
  const { ok, status, data } = await httpClient.get(SUPPLIER_ENDPOINTS.list, {
    signal,
  });
  if (!ok) throw new Error(`Loading suppliers failed (HTTP ${status})`);

  return toList(data, "suppliers");
}

/** Returns { success: true, supplier } or { success: false, message }. Throws only on network failure. */
export async function addSupplier(values) {
  const { ok, data } = await httpClient.post(
    SUPPLIER_ENDPOINTS.create,
    trimValues(values),
  );
  if (!ok)
    return {
      success: false,
      message: data.message || SUPPLIER_MESSAGES.saveFailed,
    };
  return { success: true, supplier: data };
}
