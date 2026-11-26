import { Route } from "react-router-dom";
import { AUTH_ROUTES } from "./config/auth.config";
import PublicOnlyRoute from "./guards/PublicOnlyRoute";
// Eager on purpose: the login page is the landing page, lazy-loading it would add a request waterfall.
import LoginPage from "./pages/LoginPage";

// Public routes owned by this module
export const authRoutes = (
  <Route element={<PublicOnlyRoute />}>
    <Route path={AUTH_ROUTES.login} element={<LoginPage />} />
  </Route>
);
