import { Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { ProtectedRoute, authRoutes } from "@/modules/auth";
import { companyRoutes } from "@/modules/companies";
import { DASHBOARD_ROUTES, dashboardRoutes } from "@/modules/dashboard";
import { supplierRoutes } from "@/modules/suppliers";
import PageLoader from "@/shared/components/PageLoader";
import AppLayout from "../layout/AppLayout";

// "/" and unknown URLs go to the app home; <ProtectedRoute /> sends guests to login
// and brings them back here after signing in.
const home = <Navigate to={DASHBOARD_ROUTES.home} replace />;

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={home} />

        {/* public */}
        {authRoutes}

        {/* protected: signed-in admins only, all inside the dashboard shell */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            {dashboardRoutes}
            {supplierRoutes}
            {companyRoutes}
            {/* new module? add its routes here + one line in app/config/navigation.js */}
          </Route>
        </Route>

        <Route path="*" element={home} />
      </Routes>
    </Suspense>
  );
}
