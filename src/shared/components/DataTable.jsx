import "./DataTable.css";

/**
 * Generic list table with built-in loading / error / empty states.
 * columns: [{ key, header, render?(row) }]
 */
export default function DataTable({
  columns,
  rows,
  rowKey,
  loading = false,
  error = "",
  onRetry,
  emptyMessage = "No records found.",
}) {
  if (loading) return <div className="data-table__state" role="status">Loading…</div>;

  if (error) {
    return (
      <div className="data-table__state data-table__state--error" role="alert">
        <p>{error}</p>
        {onRetry && (
          <button type="button" className="btn btn--ghost" onClick={onRetry}>
            Retry
          </button>
        )}
      </div>
    );
  }

  if (!rows?.length) return <div className="data-table__state">{emptyMessage}</div>;

  return (
    <div className="data-table">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} scope="col">{c.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={rowKey(row, i)}>
              {columns.map((c) => (
                <td key={c.key}>{c.render ? c.render(row) : row[c.key] || "—"}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
