import DataTable from "@/shared/components/DataTable";

const COLUMNS = [
  { key: "name", header: "Company" },
  { key: "code", header: "Company code" },
  { key: "email", header: "Email" },
  { key: "phone", header: "Phone" },
];

// Rows are keyed by the API's id; falls back to the row position.
const rowKey = (row, index) => row.id ?? index;

export default function CompanyTable(props) {
  return (
    <DataTable
      columns={COLUMNS}
      rowKey={rowKey}
      emptyMessage="No companies yet. Click “Add company” to create the first one."
      {...props}
    />
  );
}
