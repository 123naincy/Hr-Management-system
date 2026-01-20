// ===== ErrorState.jsx =====
export function ErrorState({ message = "Something went wrong" }) {
  return (
    <div className="error-state">
      <div className="error-icon">⚠️</div>
      <p>{message}</p>
      <button onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
}

