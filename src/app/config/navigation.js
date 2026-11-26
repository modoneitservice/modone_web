import { COMPANY_ROUTES } from "@/modules/companies";
import { DASHBOARD_ROUTES } from "@/modules/dashboard";
import { SUPPLIER_ROUTES } from "@/modules/suppliers";

/**
 * Left-navigation menu. To add a module to the sidebar, add ONE line here
 * (and register its routes in routes/AppRoutes.jsx).
 *   icon -> a key of PATHS in app/layout/icons.jsx
 *   end  -> only highlight on an exact match (use for the home page)
 */
export const NAV_ITEMS = [
  { label: "Dashboard", to: DASHBOARD_ROUTES.home, icon: "dashboard", end: true },
  { label: "Suppliers", to: SUPPLIER_ROUTES.list, icon: "suppliers" },
  { label: "Companies", to: COMPANY_ROUTES.list, icon: "companies" },
];
