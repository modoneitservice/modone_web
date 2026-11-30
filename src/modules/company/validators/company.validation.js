/**
 * Company Master validation.
 * Returns an object containing field-name -> validation-message entries.
 * Empty object means the form is valid.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const URL_REGEX = /^(https?:\/\/)?([\w-]+\.)+[\w-]{2,}(\/\S*)?$/i;
const PINCODE_REGEX = /^[A-Za-z0-9 -]{3,12}$/;
const PHONE_REGEX = /^\+?[0-9\s()-]{7,20}$/;

const optionalString = (value) => String(value ?? "").trim();

export function validateCompanyForm(values) { 
  const errors = {};

  const name = optionalString(values.name);
  const code = optionalString(values.code);
  const companyType = optionalString(values.company_type);
  const email = optionalString(values.email);
  const phone = optionalString(values.phone);
  const website = optionalString(values.website);
  const photoUrl = optionalString(values.photo_url);
  const taxNo = optionalString(values.tax_no);

  // Required fields
  if (!name) {
    errors.name = "Company name is required.";
  } else if (name.length > 255) {
    errors.name = "Company name cannot exceed 255 characters.";
  }

  if (!code) {
    errors.code = "Company code is required.";
  } else if (code.length > 50) {
    errors.code = "Company code cannot exceed 50 characters.";
  }

  if (!companyType) {
    errors.company_type = "Please select a company type.";
  } else if (!["CUSTOMER", "SUPPLIER", "BOTH"].includes(companyType)) {
    errors.company_type = "Please select a valid company type.";
  }

  // Optional contact fields
  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Enter a valid email address.";
  }

  if (phone && !PHONE_REGEX.test(phone)) {
    errors.phone = "Enter a valid phone number.";
  }

  // Optional URL fields
  if (website && !URL_REGEX.test(website)) {
    errors.website = "Enter a valid website URL.";
  }

  if (photoUrl && !URL_REGEX.test(photoUrl)) {
    errors.photo_url = "Enter a valid photo URL.";
  }

  // Tax number is optional; enforce the database field length.
  if (taxNo.length > 20) {
    errors.tax_no = "Tax number cannot exceed 20 characters.";
  }

  // Billing and shipping pincode validation, when supplied.
  ["billing_pincode", "shipping_pincode"].forEach((field) => {
    const pincode = optionalString(values[field]);
    if (pincode && !PINCODE_REGEX.test(pincode)) {
      errors[field] = "Enter a valid pincode.";
    }
  });

  // Match the supplied database column lengths.
  const lengthLimits = {
    billing_city: 100,
    billing_country: 100,
    shipping_city: 100,
    shipping_country: 100,
  };

  Object.entries(lengthLimits).forEach(([field, maxLength]) => {
    if (optionalString(values[field]).length > maxLength) {
      errors[field] = `Cannot exceed ${maxLength} characters.`;
    }
  });

  return errors;
}
