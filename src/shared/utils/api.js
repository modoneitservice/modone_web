/**
 * Backends differ in how they wrap lists: `[...]`, `{ suppliers: [...] }` or `{ data: [...] }`.
 * Change it here once if your API uses another shape.
 */
export function toList(data, key) {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.[key])) return data[key];
  if (Array.isArray(data?.data)) return data.data;
  return [];
}

/** Trims every string value of a form object before it is sent to the API. */
export function trimValues(values) {
  return Object.fromEntries(
    Object.entries(values).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v])
  );
}
