import { useState } from "react";

const CONNECTION_ERROR = "Unable to connect to server. Please try again.";

/**
 * Generic form state for "add / edit" screens.
 *  - validate(values) -> { fieldName: "message" } (empty object = valid)
 *  - onSubmit(values) -> { success: boolean, message?: string }
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const setField = (name) => (event) => {
    const { value } = event.target;
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => (e[name] ? { ...e, [name]: undefined } : e));
  };

  async function handleSubmit(event) {
    event.preventDefault();
    if (submitting) return;
    setSubmitError("");

    const found = validate(values);
    if (Object.keys(found).length > 0) {
      setErrors(found);
      return;
    }
    setErrors({});

    setSubmitting(true);
    try {
      const result = await onSubmit(values);
      if (!result.success) setSubmitError(result.message);
    } catch (err) {
      console.error("Submit failed:", err);
      setSubmitError(CONNECTION_ERROR);
    } finally {
      setSubmitting(false);
    }
  }

  return { values, errors, submitError, submitting, setField, handleSubmit };
}
