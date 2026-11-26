import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AUTH_ROUTES } from "../config/auth.config";
import { useSession } from "../hooks/useSession";
import { isValidSession } from "../validators/auth.validator";

/** Renders child routes only for a valid admin session; remembers where the user was heading. */
export default function ProtectedRoute() {
  const session = useSession();
  const location = useLocation();

  if (!isValidSession(session)) {
    return <Navigate to={AUTH_ROUTES.login} replace state={{ from: location }} />;
  }
  return <Outlet />;
}
