import { AUTH_MESSAGES } from "../config/auth.config";

/** Returns an error message, or "" when the input is valid. */
export function validateLoginForm({ email, password }) {
  if (!email?.trim() || !password) {
    return AUTH_MESSAGES.missingCredentials;
  }
  return "";
}

/** API login response must carry an admin id and the admin flag. */
export function isValidResponse(data) {
  return Boolean(data && data.userId );
}

/** Stored session object check (used by the route guard). */
export function isValidSession(user) {
  return Boolean(user && user.userId );
}
