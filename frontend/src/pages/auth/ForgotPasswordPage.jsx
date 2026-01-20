import { useState } from "react";
import { forgotPassword } from "../../services/auth.service";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await forgotPassword({ email });
    setSubmitted(true);
  };

  return (
    <div className="auth-container">
      <h2>Forgot Password</h2>

      {submitted ? (
        <p>Password reset link sent to your email.</p>
      ) : (
        <form onSubmit={handleSubmit} className="auth-form">
          <input
            type="email"
            placeholder="Registered Email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button type="submit">Send Reset Link</button>
        </form>
      )}
    </div>
  );
}
