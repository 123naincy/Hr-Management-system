// ===== DashboardLayout.jsx =====
import PageContainer from "./PageContainer";
import Breadcrumbs from "./Breadcrumbs";

export function DashboardLayout({ title, children }) {
  return (
    <PageContainer>
      <Breadcrumbs />
      <div className="page-header">
        <h1 className="page-title">{title}</h1>
      </div>
      {children}
    </PageContainer>
  );
}

export default DashboardLayout;