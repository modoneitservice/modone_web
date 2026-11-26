import { useNavigate } from "react-router-dom";
import { useForm } from "@/shared/hooks/useForm";
import { SUPPLIER_ROUTES, EMPTY_SUPPLIER } from "../config/suppliers.config";
import { addSupplier } from "../services/suppliers.service";
import { validateSupplierForm } from "../validators/supplier.validator";

/** Form state for the "Add supplier" page. On success, goes back to the list. */
export function useSupplierForm() {
  const navigate = useNavigate();

  return useForm({
    initialValues: EMPTY_SUPPLIER,
    validate: validateSupplierForm,
    onSubmit: async (values) => {
      const result = await addSupplier(values);
      if (result.success) navigate(SUPPLIER_ROUTES.list);
      return result;
    },
  });
}
