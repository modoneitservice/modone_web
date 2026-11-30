export const COMPANY_ROUTES = Object.freeze({
  list: "/companies",
  add: "/companies/new",
});

export const COMPANY_ENDPOINTS = Object.freeze({
  // Resolved against VITE_API_BASE_URL. Change to match your backend.
  list: "/companies",
  create: "/companies",
});

export const COMPANY_MESSAGES = Object.freeze({
  saveFailed: "Could not save the company. Please try again.",
});

/** Address parts shared by billing_* and shipping_* fields. */
export const ADDRESS_KEYS = Object.freeze(["address", "country", "state", "city", "pincode"]);

export const EMPTY_COMPANY = Object.freeze({
  // General information
  name: "",
  code: "",
  company_type: "",
  status: "1",
  tax_no: "",
  service_provider: "",
  website: "",
  photo_url: "",
  email: "",
  phone: "",

  // Billing address
  billing_address: "",
  billing_country: "",
  billing_state: "",
  billing_city: "",
  billing_pincode: "",

  // Shipping address
  same_as_billing: false,
  shipping_address: "",
  shipping_country: "",
  shipping_state: "",
  shipping_city: "",
  shipping_pincode: "",
});
