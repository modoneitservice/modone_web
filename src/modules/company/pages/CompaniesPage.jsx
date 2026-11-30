import { Link } from "react-router-dom";
import PageHeader from "@/shared/components/PageHeader";
import CompanyTable from "../components/CompanyTable";
import { COMPANY_ROUTES } from "../config/companies.config";
import { useCompanies } from "../hooks/useCompanies";

export default function CompaniesPage() {
  const { data, loading, error, reload } = useCompanies();

  return (
    <>
      <PageHeader title="Companies" subtitle="Manage your companies.">
        <Link to={COMPANY_ROUTES.add} className="btn btn--primary">
          Add company
        </Link>
      </PageHeader>

      <CompanyTable rows={data} loading={loading} error={error} onRetry={reload} />
    </>
  );
}
