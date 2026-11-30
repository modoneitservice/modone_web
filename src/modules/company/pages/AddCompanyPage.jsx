import PageHeader from "@/shared/components/PageHeader";
import CompanyForm from "../components/CompanyForm";
import { useCompanyForm } from "../hooks/useCompanyForm";

export default function AddCompanyPage() {
  const form = useCompanyForm();

  return (
    <>
      <PageHeader title="Add company" subtitle="Fields marked * are required." />
      <CompanyForm form={form} />
    </>
  );
}
