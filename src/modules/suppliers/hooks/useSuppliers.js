import { useFetch } from "@/shared/hooks/useFetch";
import { getSuppliers } from "../services/suppliers.service";

/** { data: supplier[] | null, loading, error, reload } */
export function useSuppliers() {
  return useFetch(getSuppliers);
}
