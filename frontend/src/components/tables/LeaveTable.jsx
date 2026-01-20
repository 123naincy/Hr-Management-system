import DataTable from "./DataTable";

export default function LeaveTable({ leaves }) {
  const columns = [
    { key: "type", label: "Type" },
    { key: "from", label: "From" },
    { key: "to", label: "To" },
    { key: "status", label: "Status" },
  ];

  return <DataTable columns={columns} data={leaves} />;
}
