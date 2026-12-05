import { Navigate, Outlet } from "react-router";

function PrivateRoute() {
  const isLoggedIn = Boolean(localStorage.getItem("userId"));

  return isLoggedIn ? <Outlet /> : <Navigate to="/" replace />;
}

export default PrivateRoute;
