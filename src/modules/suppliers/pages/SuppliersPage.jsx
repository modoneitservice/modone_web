import { Link } from "react-router-dom";
import PageHeader from "@/shared/components/PageHeader";
import SupplierTable from "../components/SupplierTable";
import { SUPPLIER_ROUTES } from "../config/suppliers.config";
import { useSuppliers } from "../hooks/useSuppliers";

export default function SuppliersPage() {
  const { data, loading, error, reload } = useSuppliers();

  return (
    <>
      <PageHeader title="Suppliers" subtitle="Manage your suppliers.">
        <Link to={SUPPLIER_ROUTES.add} className="btn btn--primary">
          Add supplier
        </Link>
      </PageHeader>

      <SupplierTable rows={data} loading={loading} error={error} onRetry={reload} />
    </>
  );
}
