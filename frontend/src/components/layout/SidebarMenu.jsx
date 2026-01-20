import { NavLink } from "react-router-dom";
import { MENU_CONFIG } from "../../config/menu.config";
import { useAuthStore } from "../../store/auth.store";

export default function SidebarMenu() {
  const { user } = useAuthStore();

  if (!user?.role) return null;

  const role = user.role;
  const basePath = `/${role.toLowerCase().replace("_", "-")}`;
  const menuItems = MENU_CONFIG[role] || [];

  return (
    <nav className="sidebar-menu">
      {menuItems.map((item) => {
        const fullPath = `${basePath}/${item.path}`;

        return (
          <NavLink
            key={fullPath}
            to={fullPath}
            end
            className={({ isActive }) => isActive ? "active" : ""}
          >
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}