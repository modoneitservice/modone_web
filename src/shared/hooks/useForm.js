import { useState } from "react";

const CONNECTION_ERROR = "Unable to connect to server. Please try again.";

/**
 * Generic form state for "add / edit" screens.
 *  - validate(values) -> { fieldName: "message" } (empty object = valid)
 *  - onSubmit(values) -> { success: boolean, message?: string }
 *
 * setField(name)      -> returns an onChange handler for <input>/<select>/<textarea>/checkbox
 * updateFields(patch) -> sets several fields at once (e.g. { a: 1, b: 2 })
 */
export function useForm({ initialValues, validate, onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const updateFields = (patch) => {
    setValues((v) => ({ ...v, ...patch }));
    setErrors((e) => {
      const touched = Object.keys(patch).filter((k) => e[k]);
      if (touched.length === 0) return e;
      const next = { ...e };
      touched.forEach((k) => delete next[k]);
      return next;
    });
  };

  const setField = (name) => (event) => {
    const { type, checked, value } = event.target;
    updateFields({ [name]: type === "checkbox" ? checked : value });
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

  return { values, errors, submitError, submitting, setField, updateFields, handleSubmit };
}
