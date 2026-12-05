import { Link, NavLink, Outlet } from 'react-router'

const navigationItems = [
  { label: 'Overview', to: '/home', end: true },
  { label: 'Account details', to: '/account-details' },
  { label: 'Beneficiaries', to: '/my-beneficiaries' },
  { label: 'Send money', to: '/sendMoney' },
]

function AppLayout() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link className="brand" to="/home" aria-label="Poc Bank home">
          <span className="brand-name">Poc Bank</span>
        </Link>

        <div className="header-account">
          <span className="account-name">Personal account</span>
          <Link className="sign-out-link" to="/">Sign out</Link>
        </div>
      </header>

      <div className="app-body">
        <aside className="sidebar" aria-label="Main navigation">
          <p className="sidebar-label">Menu</p>
          <nav className="sidebar-nav">
            {navigationItems.map(({ label, to, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className="sidebar-link"
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </aside>

        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AppLayout