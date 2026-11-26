import { useNavigate } from "react-router-dom";
import { useForm } from "@/shared/hooks/useForm";
import { COMPANY_ROUTES, EMPTY_COMPANY } from "../config/companies.config";
import { addCompany } from "../services/companies.service";
import { validateCompanyForm } from "../validators/company.validator";

/** Form state for the "Add company" page. On success, goes back to the list. */
export function useCompanyForm() {
  const navigate = useNavigate();

  return useForm({
    initialValues: EMPTY_COMPANY,
    validate: validateCompanyForm,
    onSubmit: async (values) => {
      const result = await addCompany(values);
      if (result.success) navigate(COMPANY_ROUTES.list);
      return result;
    },
  });
}
