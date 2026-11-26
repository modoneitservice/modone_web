import { lazy } from "react";
import { Route } from "react-router-dom";
import { SUPPLIER_ROUTES } from "./config/suppliers.config";

// Code-split: each page becomes its own chunk, loaded on first visit.
const SuppliersPage = lazy(() => import("./pages/SuppliersPage"));
const AddSupplierPage = lazy(() => import("./pages/AddSupplierPage"));

// Routes owned by this module (rendered inside <ProtectedRoute /> + <AppLayout /> by the app)
export const supplierRoutes = (
  <>
    <Route path={SUPPLIER_ROUTES.list} element={<SuppliersPage />} />
    <Route path={SUPPLIER_ROUTES.add} element={<AddSupplierPage />} />
  </>
);
