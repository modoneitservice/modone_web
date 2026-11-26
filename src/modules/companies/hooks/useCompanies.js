import { useFetch } from "@/shared/hooks/useFetch";
import { getCompanies } from "../services/companies.service";

/** { data: company[] | null, loading, error, reload } */
export function useCompanies() {
  return useFetch(getCompanies);
}
