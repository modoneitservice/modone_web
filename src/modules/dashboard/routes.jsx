import { lazy } from "react";
import { Route } from "react-router-dom";
import { DASHBOARD_ROUTES } from "./config/dashboard.config";

// Code-split: each module's pages become their own chunk, loaded on first visit.
const DashboardPage = lazy(() => import("./pages/DashboardPage"));

// Routes owned by this module (rendered inside <ProtectedRoute /> by the app)
export const dashboardRoutes = (
  <Route path={DASHBOARD_ROUTES.home} element={<DashboardPage />} />
);
