import { useParams } from "react-router-dom";
import { useState } from "react";
import { resetPassword } from "../../services/auth.service";

export default function ResetPasswordPage() {
  const { token } = useParams();
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await resetPassword({ token, password });
    setDone(true);
  };

  return (
    <div className="auth-container">
      <h2>Reset Password</h2>

      {done ? (
        <p>Password successfully reset.</p>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="password"
            placeholder="New Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Reset Password</button>
        </form>
      )}
    </div>
  );
}
