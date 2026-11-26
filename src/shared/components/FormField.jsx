import { useId } from "react";
import "./FormField.css";

/** Label + input (or textarea) + inline error. `wide` spans both grid columns. Extra props go to the input. */
export default function FormField({ label, error, required = false, multiline = false, wide = false, ...inputProps }) {
  const id = useId();
  const Control = multiline ? "textarea" : "input";

  return (
    <div className={`form-field${error ? " form-field--error" : ""}${wide ? " form-field--wide" : ""}`}>
      <label htmlFor={id}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      <Control
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...inputProps}
      />
      {error && (
        <span id={`${id}-error`} className="form-field__error">
          {error}
        </span>
      )}
    </div>
  );
}
