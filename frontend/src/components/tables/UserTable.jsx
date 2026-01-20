import DataTable from "./DataTable";

export default function UserTable({ users }) {
  const columns = [
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
    { key: "role", label: "Role" },
  ];

  return <DataTable columns={columns} data={users} />;
}
