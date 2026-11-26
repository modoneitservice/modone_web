import { httpClient } from "@/shared/services/httpClient";
import { AUTH_ENDPOINTS, AUTH_MESSAGES } from "../config/auth.config";
import { isValidResponse } from "../validators/auth.validator";
import { clearSession, saveSession } from "./session.service";

/**
 * Logs an admin in.
 * Returns { success: true, user } or { success: false, message }.
 * Throws only on network failure / timeout.
 */
export async function login({ email, password, rememberMe }) {
  const cleanEmail = email.trim();

  const { ok, data } = await httpClient.post(AUTH_ENDPOINTS.login, {
    email: cleanEmail,
    password,
  });
 //alert("object="+JSON.stringify(data.user.userId, null, 2));
  
  if (!ok || !isValidResponse(data.user)) {
    return {
      success: false,
      message: data.message || AUTH_MESSAGES.invalidCredentials,
    };
  }  
  const user = {
    userId: data.user.userId,
    email: data.user.email || cleanEmail,
    username: data.user.username,
  };
   
  saveSession(user, { rememberMe, email: cleanEmail });
  return { success: true, user };  
}

export function logout() {
  clearSession();
}
