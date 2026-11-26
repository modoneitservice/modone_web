import { Link } from "react-router-dom";
import { useSession } from "@/modules/auth";
import { COMPANY_ROUTES } from "@/modules/companies";
import { SUPPLIER_ROUTES } from "@/modules/suppliers";
import PageHeader from "@/shared/components/PageHeader";
import { DASHBOARD_TEXT } from "../config/dashboard.config";
import "../styles/DashboardPage.css";

// Shortcuts to the most common actions. Add a card here when a module gets a new main action.
const QUICK_ACTIONS = [
  { title: "Add supplier", text: "Register a new supplier.", to: SUPPLIER_ROUTES.add },
  { title: "Add company", text: "Register a new company.", to: COMPANY_ROUTES.add },
];

// Header, sidebar and footer come from <AppLayout />; this page is only the body.
export default function DashboardPage() {
  const user = useSession();

  return (
    <>    
      <PageHeader
        title={DASHBOARD_TEXT.welcome}
        subtitle={`${DASHBOARD_TEXT.subtitle} Signed in as ${user?.email} (Admin ID: ${user?.username}).`}
      />
 start of section 
      <section className="quick-actions" aria-label="Quick actions">
        {QUICK_ACTIONS.map((action) => (
          <Link key={action.to} to={action.to} className="quick-action">
            <h3>{action.title}</h3>
            <p>{action.text}</p>
          </Link>
        ))}
      </section>
    </>
  );
}
