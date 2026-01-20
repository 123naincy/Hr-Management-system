import { useEffect, useState } from "react";
import { getUsers } from "../../services/admin.service";

import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

import AccountStatusToggle from "./AccountStatusToggle";
import ResetUserPassword from "./ResetUserPassword";

export default function UserListPage() {
  const [users, setUsers] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getUsers()
      .then((res) => setUsers(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!users?.length) return <EmptyState />;

  return (
    <div className="page-container">
      <h1>User Management</h1>

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <AccountStatusToggle user={u} />
              </td>
              <td>
                <ResetUserPassword userId={u.id} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
