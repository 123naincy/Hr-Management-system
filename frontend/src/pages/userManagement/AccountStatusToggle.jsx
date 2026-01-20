import { toggleUserStatus } from "../../services/admin.service";

export default function AccountStatusToggle({ user }) {
  const handleToggle = async () => {
    await toggleUserStatus(user.id);
  };

  return (
    <button onClick={handleToggle}>
      {user.active ? "Disable" : "Enable"}
    </button>
  );
}
