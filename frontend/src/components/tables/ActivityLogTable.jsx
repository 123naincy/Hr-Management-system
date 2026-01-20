import DataTable from "./DataTable";

export default function ActivityLogTable({ logs }) {
  const columns = [
    { key: "actor", label: "Actor" },
    { key: "action", label: "Action" },
    { key: "target", label: "Target" },
    { key: "date", label: "Date" },
  ];

  return <DataTable columns={columns} data={logs} />;
}
