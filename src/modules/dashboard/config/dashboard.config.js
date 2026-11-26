import { PATHS } from "@/shared/config/paths";

export const DASHBOARD_ROUTES = Object.freeze({
  home: PATHS.dashboard,
});

export const DASHBOARD_ENDPOINTS = Object.freeze({
  // Add dashboard API paths here (resolved against VITE_API_BASE_URL)
  // summary: "/dashboard/summary",
});

export const DASHBOARD_TEXT = Object.freeze({
  welcome: "Welcome to Dashboard!",
  subtitle: "Pick up where you left off.",
});
