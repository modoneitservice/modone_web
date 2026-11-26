import { PATHS } from "@/shared/config/paths";

export const AUTH_ROUTES = Object.freeze({
  login: PATHS.login,
  afterLogin: PATHS.dashboard,
});

export const AUTH_ENDPOINTS = Object.freeze({
  // Resolved against VITE_API_BASE_URL
  login: "/v1/auth/login",
});

export const AUTH_STORAGE_KEYS = Object.freeze({
  adminUser: "adminUser",
  rememberedEmail: "rememberedEmail",
});

export const AUTH_MESSAGES = Object.freeze({
  missingCredentials: "Please enter Email and Password.",
  invalidCredentials: "Invalid Email or Password.",
  serverUnreachable: "Unable to connect to server. Please try again.",
  forgotPassword: "Please contact your administrator to reset your password.",
});
