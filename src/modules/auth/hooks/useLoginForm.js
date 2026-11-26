import { useState } from "react";
import { AUTH_MESSAGES } from "../config/auth.config";
import { login } from "../services/auth.service";
import { getRememberedEmail } from "../services/session.service";
import { validateLoginForm } from "../validators/auth.validator";

/**
 * Form state + submit logic for the login page.
 * On success nothing is navigated here: saving the session makes <PublicOnlyRoute />
 * redirect to the right page.
 */
export function useLoginForm() {
  const [email, setEmail] = useState(getRememberedEmail); // lazy: read storage once
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(() => Boolean(getRememberedEmail()));
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    setError("");

    const validationError = validateLoginForm({ email, password });
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    try {
      const result = await login({ email, password, rememberMe });
      if (!result.success) setError(result.message);
    } catch (err) {
      console.error("Login request failed:", err);
      setError(AUTH_MESSAGES.serverUnreachable);
    } finally {
      setLoading(false);
    }
  }

  return {
    email, setEmail,
    password, setPassword,
    rememberMe, setRememberMe,
    showPassword, toggleShowPassword: () => setShowPassword((v) => !v),
    loading,
    error,
    submit,
    forgotPassword: () => setError(AUTH_MESSAGES.forgotPassword),
  };
}
