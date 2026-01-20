// ===== Header.jsx =====
export function Header() {
  return (
    <header className="header">
      <div className="header-left">
        <span className="header-greeting">Welcome to OfficeMS</span>
      </div>
      <div className="header-right">
        <span className="header-date">{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</span>
      </div>
    </header>
  );
}
export default Header;