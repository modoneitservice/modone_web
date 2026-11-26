import "./PageLoader.css";

/** `inline` = fills only the content area (keeps header/sidebar visible); default = whole screen. */
export default function PageLoader({ inline = false }) {
  return (
    <div
      className={`page-loader${inline ? " page-loader--inline" : ""}`}
      role="status"
      aria-live="polite"
    >
      Loading…
    </div>
  );
}
