import DataTable from "@/shared/components/DataTable";

const COLUMNS = [
  { key: "name", header: "Supplier" },
  { key: "contactPerson", header: "Contact person" },
  { key: "email", header: "Email" },
  { key: "phone", header: "Phone" },
];

// Rows are keyed by the API's id; falls back to the row position.
const rowKey = (row, index) => row.id ?? index;

export default function SupplierTable(props) {
  return (
    <DataTable
      columns={COLUMNS}
      rowKey={rowKey}
      emptyMessage="No suppliers yet. Click “Add supplier” to create the first one."
      {...props}
    />
  );
}
