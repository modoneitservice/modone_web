import PageHeader from "@/shared/components/PageHeader";
import SupplierForm from "../components/SupplierForm";
import { useSupplierForm } from "../hooks/useSupplierForm";

export default function AddSupplierPage() {
  const form = useSupplierForm();

  return (
    <>
      <PageHeader title="Add supplier" subtitle="Fields marked * are required." />
      <SupplierForm form={form} />
    </>
  );
}
