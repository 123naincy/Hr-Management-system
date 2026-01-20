import { resetUserPassword } from "../../services/admin.service";

export default function ResetUserPassword({ userId }) {
  const handleReset = async () => {
    await resetUserPassword(userId);
  };

  return <button onClick={handleReset}>Reset Password</button>;
}
