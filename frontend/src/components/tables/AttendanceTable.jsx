import DataTable from "./DataTable";

export default function AttendanceTable({ records }) {
  const columns = [
    { key: "date", label: "Date" },
    { key: "status", label: "Status" },
    { key: "hours", label: "Hours" },
  ];

  return <DataTable columns={columns} data={records} />;
}
