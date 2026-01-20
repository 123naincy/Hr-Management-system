// ===== ErrorToast.jsx =====
export function ErrorToast({ message }) {
  if (!message) return null;
  return (
    <div className="toast error">
      <span className="toast-icon">❌</span>
      {message}
    </div>
  );
}

export default ErrorToast;