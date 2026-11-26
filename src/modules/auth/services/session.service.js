import { AUTH_STORAGE_KEYS } from "../config/auth.config";

const { adminUser: USER_KEY, rememberedEmail: EMAIL_KEY } = AUTH_STORAGE_KEYS;

// Browser storage can throw (private mode, blocked cookies) -> never let it crash the UI.
const safe = (fn, fallback) => {
  try {
    return fn();
  } catch {
    return fallback;
  }
};

// --- tiny external store so React (useSyncExternalStore) can subscribe to the session ---
const listeners = new Set();
let cache = { raw: undefined, value: null };

const emit = () => listeners.forEach((listener) => listener());

// Another tab logged in/out (storage events only fire for localStorage in *other* tabs).
function onStorage(event) {
  if (event.key === null || event.key === USER_KEY) emit();
}

export function subscribeSession(listener) {
  listeners.add(listener);
  if (listeners.size === 1) window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) window.removeEventListener("storage", onStorage);
  };
}

export function getRememberedEmail() {
  return safe(() => localStorage.getItem(EMAIL_KEY), null) || "";
}

/** Returns a referentially stable object until the stored value changes. */
export function getSession() {
  const raw = safe(
    () => localStorage.getItem(USER_KEY) ?? sessionStorage.getItem(USER_KEY),
    null,
  );
  if (raw !== cache.raw) {
    cache = { raw, value: raw ? safe(() => JSON.parse(raw), null) : null };
  }
  return cache.value;
}

/**
 * rememberMe = true  -> persist in localStorage (survives browser restart)
 * rememberMe = false -> sessionStorage only (cleared when the tab closes)
 */
export function saveSession(adminUser, { rememberMe, email }) {
  safe(() => {
    const json = JSON.stringify(adminUser);
    if (rememberMe) {
      localStorage.setItem(EMAIL_KEY, email);
      localStorage.setItem(USER_KEY, json);
      sessionStorage.removeItem(USER_KEY);
    } else {
      localStorage.removeItem(EMAIL_KEY);
      localStorage.removeItem(USER_KEY);
      sessionStorage.setItem(USER_KEY, json);
    }
  });
  emit();
}

export function clearSession() {
  safe(() => {
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(USER_KEY);
  });
  emit();
}
