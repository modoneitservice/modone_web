import { Link } from "react-router-dom";
import FormField from "@/shared/components/FormField";
import { ADDRESS_KEYS, COMPANY_ROUTES } from "../config/companies.config";
import { billingToShipping } from "../utils/address";
import "../styles/CompanyForm.css";

const ADDRESS_LAYOUT = [
  { key: "address", label: "Address", multiline: true, wide: true },
  { key: "country", label: "Country" },
  { key: "state", label: "State" },
  { key: "city", label: "City" },
  { key: "pincode", label: "Pincode" },
];

/**
 * Presentational component.
 * Form state, validation and submission are managed by useCompanyForm()
 * and passed through the `form` prop.
 */
export default function CompanyForm({ form }) {
  const { values, errors, submitError, submitting, setField, updateFields, handleSubmit } = form;

  const sameAsBilling = Boolean(values.same_as_billing);

  // Tick  -> copy every billing field into shipping.
  // Untick -> keep the copied values, the user can now edit them.
  const handleSameAsBillingChange = (event) => {
    const checked = event.target.checked;
    updateFields({
      same_as_billing: checked,
      ...(checked ? billingToShipping(values) : {}),
    });
  };

  // Billing input: update billing_x, and shipping_x too while "Same as billing" is ticked.
  const handleBillingChange = (key) => (event) => {
    const value = event.target.value;
    updateFields({
      [`billing_${key}`]: value,
      ...(sameAsBilling ? { [`shipping_${key}`]: value } : {}),
    });
  };

  const renderAddressFields = (prefix) =>
    ADDRESS_LAYOUT.filter(({ key }) => ADDRESS_KEYS.includes(key)).map(
      ({ key, label, multiline, wide }) => {
        const name = `${prefix}_${key}`;
        const isShipping = prefix === "shipping";
        return (
          <FormField
            key={name}
            label={label}
            multiline={multiline}
            wide={wide}
            value={values[name]}
            onChange={isShipping ? setField(name) : handleBillingChange(key)}
            error={errors[name]}
            disabled={isShipping && sameAsBilling}
          />
        );
      },
    );

  return (
    <form className="form-card" onSubmit={handleSubmit} noValidate>
      {submitError && (
        <div className="form-error" role="alert">
          {submitError}
        </div>
      )}

      {/* General Information */}
      <section className="form-section">
        <h3 className="form-section__title">General Information</h3>

        <div className="form-grid">
          <FormField label="Company name" required value={values.name} onChange={setField("name")} error={errors.name} />
          <FormField label="Company code" required value={values.code} onChange={setField("code")} error={errors.code} />

          <div className={`form-field${errors.company_type ? " form-field--error" : ""}`}>
            <label htmlFor="company_type">
              Company type <span aria-hidden="true">*</span>
            </label>
            <select
              id="company_type"
              name="company_type"
              value={values.company_type}
              onChange={setField("company_type")}
              aria-invalid={Boolean(errors.company_type)}
              aria-describedby={errors.company_type ? "company_type-error" : undefined}
            >
              <option value="">Select company type</option>
              <option value="CUSTOMER">Customer</option>
              <option value="SUPPLIER">Supplier</option>
              <option value="BOTH">Both</option>
            </select>
            {errors.company_type && (
              <span id="company_type-error" className="form-field__error" role="alert">
                {errors.company_type}
              </span>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="status">Status</label>
            <select id="status" name="status" value={values.status} onChange={setField("status")}>
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </div>

          <FormField label="Tax number / GSTIN" value={values.tax_no} onChange={setField("tax_no")} error={errors.tax_no} />
          <FormField label="Service provider" value={values.service_provider} onChange={setField("service_provider")} error={errors.service_provider} />
          <FormField label="Website" value={values.website} onChange={setField("website")} error={errors.website} />
          <FormField label="Photo URL" value={values.photo_url} onChange={setField("photo_url")} error={errors.photo_url} />
          <FormField label="Email" type="email" value={values.email} onChange={setField("email")} error={errors.email} />
          <FormField label="Phone" type="tel" value={values.phone} onChange={setField("phone")} error={errors.phone} />
        </div>
      </section>

      {/* Billing Address */}
      <section className="form-section">
        <h3 className="form-section__title">Billing Address</h3>
        <div className="form-grid">{renderAddressFields("billing")}</div>
      </section>

      {/* Shipping Address */}
      <section className="form-section">
        <div className="form-section__heading">
          <h3 className="form-section__title">Shipping Address</h3>

          <label className="form-checkbox" htmlFor="same_as_billing">
            <input
              id="same_as_billing"
              name="same_as_billing"
              type="checkbox"
              checked={sameAsBilling}
              onChange={handleSameAsBillingChange}
            />
            <span>Same as Billing Address</span>
          </label>
        </div>

        <div className="form-grid">{renderAddressFields("shipping")}</div>
      </section>

      <div className="form-actions">
        <Link to={COMPANY_ROUTES.list} className="btn btn--ghost">
          Cancel
        </Link>

        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? "Saving..." : "Save company"}
        </button>
      </div>
    </form>
  );
}
