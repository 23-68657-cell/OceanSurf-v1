import './Sidebar.css';

function Sidebar({ activePage, onNavigate, onLogout, teacher }) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard Home', icon: '🏠' },
    { id: 'modules', label: 'My Modules', icon: '📁' },
    { id: 'questionnaires', label: 'Questionnaires', icon: '📝' },
    { id: 'results', label: 'Student Results', icon: '📊' },
  ];

  const bottomItems = [
    { id: 'settings', label: 'Settings', icon: '⚙️' },
    { id: 'help', label: 'Help & Support', icon: '❓' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <span className="sidebar-logo-icon">🌊</span>
        <span className="sidebar-logo-text">OceanSurf</span>
      </div>

      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Main</p>
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="sidebar-bottom">
        {bottomItems.map((item) => (
          <button
            key={item.id}
            className={`sidebar-nav-item secondary ${activePage === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
          >
            <span className="sidebar-nav-icon">{item.icon}</span>
            {item.label}
          </button>
        ))}
        {teacher && (
          <div className="sidebar-teacher">
            <span className="sidebar-teacher-name">{teacher.name}</span>
            <button className="sidebar-logout" onClick={onLogout}>
              Log out
            </button>
          </div>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;