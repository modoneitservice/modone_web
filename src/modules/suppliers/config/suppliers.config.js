export const SUPPLIER_ROUTES = Object.freeze({
  list: "/suppliers",
  add: "/suppliers/new",
});

export const SUPPLIER_ENDPOINTS = Object.freeze({
  // Resolved against VITE_API_BASE_URL. Change to match your backend.
  list: "/suppliers",
  create: "/suppliers",
});

export const SUPPLIER_MESSAGES = Object.freeze({
  saveFailed: "Could not save the supplier. Please try again.",
});

export const EMPTY_SUPPLIER = Object.freeze({
  name: "",
  contactPerson: "",
  email: "",
  phone: "",
  address: "",
});
