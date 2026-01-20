
// ===== Breadcrumbs.jsx (uses react-router-dom) =====
import { useLocation } from "react-router-dom";

export function Breadcrumbs() {
  const { pathname } = useLocation();
  const parts = pathname.split("/").filter(Boolean);

  if (parts.length === 0) return null;

  return (
    <div className="breadcrumbs">
      <span className="breadcrumb-home">🏠 Home</span>
      {parts.map((p, i) => (
        <span key={i} className="breadcrumb-item">
          <span className="breadcrumb-separator">/</span>
          {p.charAt(0).toUpperCase() + p.slice(1)}
        </span>
      ))}
    </div>
  );
}

export default Breadcrumbs;