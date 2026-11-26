import { isValidEmail, isValidPhone } from "@/shared/utils/validators";

/** Returns { fieldName: "message" }; an empty object means the form is valid. */
export function validateCompanyForm(values) {
  const errors = {};
  if (!values.name?.trim()) errors.name = "Company name is required.";
  if (values.email?.trim() && !isValidEmail(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (values.phone?.trim() && !isValidPhone(values.phone.trim()))
    errors.phone = "Enter a valid phone number.";
  return errors;
}
