import { Navigate, Outlet, useLocation } from "react-router-dom";
import { AUTH_ROUTES } from "../config/auth.config";
import { useSession } from "../hooks/useSession";
import { isValidSession } from "../validators/auth.validator";

/** Login-style pages: signed-in admins are sent on to where they were going (or the default page). */
export default function PublicOnlyRoute() {
  const session = useSession();
  const { state } = useLocation();

  if (isValidSession(session)) {
    const from = state?.from;
    const target = from?.pathname
      ? `${from.pathname}${from.search ?? ""}${from.hash ?? ""}`
      : AUTH_ROUTES.afterLogin;
    return <Navigate to={target} replace />;
  }
  return <Outlet />;
}
