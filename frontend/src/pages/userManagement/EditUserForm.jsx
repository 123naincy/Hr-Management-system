import { updateUser } from "../../services/admin.service";

export default function EditUserForm({ user }) {
  if (!user) return null;

  const handleSave = async () => {
    await updateUser(user.id, user);
  };

  return (
    <button onClick={handleSave}>Save Changes</button>
  );
}
