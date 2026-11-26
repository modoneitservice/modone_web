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

export const EMPTY_COMPANY = Object.freeze({
  name: "",
  code: "",
  email: "",
  phone: "",
  address: "",
});
