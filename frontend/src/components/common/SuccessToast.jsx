// ===== SuccessToast.jsx =====
export function SuccessToast({ message }) {
  if (!message) return null;
  return (
    <div className="toast success">
      <span className="toast-icon">✅</span>
      {message}
    </div>
  );
}

export default SuccessToast;