import { useEffect } from "react";
import { Link, NavLink, Outlet } from "react-router";
import { fetchUser } from "../services/api";
import { useDispatch } from "react-redux";
import { setUser } from "../store/user/actions";

const navigationItems = [
  { label: "Dashboard", to: "/home", end: true },
  { label: "Account details", to: "/account-details" },
  { label: "Beneficiaries", to: "/my-beneficiaries" },
  { label: "Funds transfer", to: "/funds-transfer" },
];

function AppLayout() {
  const dispatch = useDispatch();
  const getUserInfo = async () => {
    const userId = localStorage.getItem("userId");
    if (userId) {
      try {
        const user = await fetchUser(userId);
        dispatch(setUser(user));
      } catch (error) {
        console.error("Error fetching user info:", error);
      }
    }
  };

  useEffect(() => {
    getUserInfo();
  }, []);
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link className="brand" to="/home">
          <span className="brand-name">Poc Bank</span>
        </Link>

        <div className="header-account">
          <span className="account-name">Personal account</span>
          <Link className="sign-out-link" to="/" onClick={() => localStorage.removeItem("userId")}>
            Sign out
          </Link>
        </div>
      </header>

      <div className="app-body">
        <aside className="sidebar">
          <p className="sidebar-label">Menu</p>
          <nav className="sidebar-nav">
            {navigationItems.map(({ label, to, end }) => (
              <NavLink key={to} to={to} end={end} className="sidebar-link">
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
  );
}

export default AppLayout;
