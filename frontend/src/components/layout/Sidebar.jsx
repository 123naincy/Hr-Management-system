import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import SidebarMenu from "./SidebarMenu";
import { useTheme } from "../../app/ThemeProvider";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  // Route change pe sidebar band (mobile UX)
  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  // Window resize pe auto-close (desktop mode me)
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && open) {
        setOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [open]);

  return (
    <>
      {/* MOBILE TOGGLE BUTTON */}
      <button
        className="sidebar-toggle"
        onClick={() => setOpen(prev => !prev)}
        aria-label="Toggle sidebar"
      >
        ☰
      </button>

      {/* SIDEBAR */}
      <aside className={`sidebar ${open ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2 className="logo">
            <span className="logo-icon">🏢</span>
            OfficeMS
          </h2>
        </div>

        <SidebarMenu />

        <div className="sidebar-footer">
          <button onClick={toggleTheme} className="theme-toggle">
            <span className="theme-icon">
              {theme === "light" ? "🌙" : "☀️"}
            </span>
            <span className="theme-label">
              {theme === "light" ? "Dark Mode" : "Light Mode"}
            </span>
          </button>
        </div>
      </aside>

      {/* OVERLAY */}
      {open && (
        <div
          className="sidebar-overlay show"
          onClick={() => setOpen(false)}
        />
      )}
    </>
  );
}