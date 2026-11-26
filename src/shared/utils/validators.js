// Small, reusable field checks. Module validators compose these.
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
export const isValidPhone = (value) => /^[0-9+\-\s()]{7,15}$/.test(value);
