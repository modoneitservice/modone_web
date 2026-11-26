import { lazy } from "react";
import { Route } from "react-router-dom";
import { COMPANY_ROUTES } from "./config/companies.config";

// Code-split: each page becomes its own chunk, loaded on first visit.
const CompaniesPage = lazy(() => import("./pages/CompaniesPage"));
const AddCompanyPage = lazy(() => import("./pages/AddCompanyPage"));

// Routes owned by this module (rendered inside <ProtectedRoute /> + <AppLayout /> by the app)
export const companyRoutes = (
  <>
    <Route path={COMPANY_ROUTES.list} element={<CompaniesPage />} />
    <Route path={COMPANY_ROUTES.add} element={<AddCompanyPage />} />
  </>
);
