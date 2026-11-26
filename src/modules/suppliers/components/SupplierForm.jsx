import { Link } from "react-router-dom";
import FormField from "@/shared/components/FormField";
import { SUPPLIER_ROUTES } from "../config/suppliers.config";

/** Presentational form: all state comes from useSupplierForm() via the `form` prop. */
export default function SupplierForm({ form }) {
  const { values, errors, submitError, submitting, setField, handleSubmit } = form;

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="form-error" role="alert">
          {submitError}
        </div>
      )}

      <div className="form-grid">
        <FormField
          label="Supplier name"
          required
          value={values.name}
          onChange={setField("name")}
          error={errors.name}
        />
        <FormField
          label="Contact person"
          value={values.contactPerson}
          onChange={setField("contactPerson")}
          error={errors.contactPerson}
        />
        <FormField
          label="Email"
          type="email"
          value={values.email}
          onChange={setField("email")}
          error={errors.email}
        />
        <FormField
          label="Phone"
          type="tel"
          value={values.phone}
          onChange={setField("phone")}
          error={errors.phone}
        />
        <FormField
          label="Address"
          multiline
          wide
          value={values.address}
          onChange={setField("address")}
          error={errors.address}
        />
      </div>

      <div className="form-actions">
        <Link to={SUPPLIER_ROUTES.list} className="btn btn--ghost">
          Cancel
        </Link>
        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? "Saving..." : "Save supplier"}
        </button>
      </div>
    </form>
  );
}
