// Single place where environment variables are read.
// Everything else imports from here, never from import.meta.env directly.

const raw = import.meta.env;

function required(name) {
  const value = raw[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Check your .env.${raw.MODE} file.`
    );
  }
  return value;
}

export const env = Object.freeze({
  appEnv: raw.VITE_APP_ENV || raw.MODE,
  apiBaseUrl: required("VITE_API_BASE_URL").replace(/\/+$/, ""),
  apiTimeoutMs: Number(raw.VITE_API_TIMEOUT_MS) || 15000,
  isDev: raw.VITE_APP_ENV === "development",
  isQa: raw.VITE_APP_ENV === "qa",
  isProd: raw.VITE_APP_ENV === "production",
});
