// ===== AppLayout.jsx =====
import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export function AppLayout({ children }) {
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <Header />
        <div className="content">{children}</div>
        <Footer />
      </div>
    </div>
  );
}