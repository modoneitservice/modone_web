import { httpClient } from "@/shared/services/httpClient";
import { toList, trimValues } from "@/shared/utils/api";
import
  {
    COMPANY_ENDPOINTS,
    COMPANY_MESSAGES,
  } from "../config/companies.config";

/** Resolves with an array of companies. Throws on network failure or a non-2xx response. */
export async function getCompanies( { signal } = {} )
{
  const { ok, status, data } = await httpClient.get( COMPANY_ENDPOINTS.list, {
    signal,
  } );
  if ( !ok ) throw new Error( `Loading companies failed (HTTP ${ status })` );
  return toList( data, "companies" );
}

/** Returns { success: true, company } or { success: false, message }. Throws only on network failure. */
export async function addCompany( values )
{
  const { ok, data } = await httpClient.post(
    COMPANY_ENDPOINTS.create,
    trimValues( values ),
  );
  if ( !ok )
    return {
      success: false,
      message: data.message || COMPANY_MESSAGES.saveFailed,
    };
  return { success: true, company: data };
}
