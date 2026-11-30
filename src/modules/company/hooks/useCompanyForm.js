import { useNavigate } from "react-router-dom";
import { useForm } from "@/shared/hooks/useForm";
import { COMPANY_ROUTES, EMPTY_COMPANY } from "../config/companies.config";
import { addCompany } from "../services/companies.service";
import { billingToShipping } from "../utils/address";
import { validateCompanyForm } from "../validators/company.validation";

/** Form state for the "Add company" page. On success, goes back to the list. */
export function useCompanyForm() {
  const navigate = useNavigate();

  return useForm({
    initialValues: EMPTY_COMPANY,
    validate: validateCompanyForm,
    onSubmit: async (values) => {
      // Safety net: when "Same as billing" is ticked, shipping always equals billing.
      const payload = values.same_as_billing ? { ...values, ...billingToShipping(values) } : values;

      const result = await addCompany(payload);
      if (result.success) navigate(COMPANY_ROUTES.list);
      return result;
    },
  });
}
