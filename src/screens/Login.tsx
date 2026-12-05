import { useState, type FormEvent } from "react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Link, useNavigate } from "react-router";
import { useDispatch } from "react-redux";
import { setUser } from "../store/user/actions";
import { authenticateUser } from "../services/api";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [state, setState] = useState({
    customerId: "",
    password: "",
  });
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (event: any) => {
    event.preventDefault();
    setError(null);

    if (!state.customerId.trim() || !state.password) {
      setError("Enter your customer ID and password.");
      return;
    }

    setIsLoading(true);
    const resp = await authenticateUser(
      state.customerId.trim(),
      state.password,
    );
    setIsLoading(false);
    if (resp && resp.success && resp.data) {
      dispatch(setUser(resp.data));
      localStorage.setItem("userId", resp.data.id);
      navigate("/home");
    }
    if (!resp || !resp.success) {
      setError("Unable to sign in right now. Please try again.");
    }
    return;
    try {
      let response: Response;
      try {
        if (state.customerId.trim() === "admin" && state.password === "admin") {
          dispatch(
            setUser({
              holderName: "Admin User",
              accountType: "Savings",
              accountNumber: "SB1002345678",
              availableBalance: 10000,
              lastLoginAt: new Date().toISOString(),
            }),
          );
          navigate("/home");
          return;
        }
        // response = await fetch("/api/login", {
        //   method: "POST",
        //   headers: { "Content-Type": "application/json" },
        //   body: JSON.stringify({
        //     customerId: state.customerId.trim(),
        //     password: state.password,
        //   }),
        // });
      } catch {
        setError(
          "Could not reach the server. Check your connection and try again.",
        );
        return;
      }

      let result: unknown = null;
      try {
        result = await response.json();
      } catch {}

      if (!response.ok) {
        setError(
          response.status === 401 || response.status === 403
            ? "Customer ID or password is incorrect."
            : "Unable to sign in right now. Please try again.",
        );
        return;
      }
      navigate("/home");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <main className="login-page">
      <section className="login-card">
        <Link className="brand login-brand" to="/">
          <span className="brand-name">Portal Login</span>
        </Link>
        <form onSubmit={handleSubmit}>
          <label className="login-label">Customer ID</label>
          <Input
            id="customer-id"
            name="customerId"
            type="text"
            value={state.customerId}
            onChange={(event) => {
              setState((current) => ({
                ...current,
                customerId: event.target.value,
              }));
              setError(null);
            }}
            disabled={isLoading}
          />

          <label className="login-label login-password-label">Password</label>
          <Input
            id="password"
            name="password"
            type="password"
            value={state.password}
            onChange={(event) => {
              setState((current) => ({
                ...current,
                password: event.target.value,
              }));
              setError(null);
            }}
            disabled={isLoading}
          />

          {error && (
            <p className="login-error" role="alert">
              {error}
            </p>
          )}

          <Button
            type="submit"
            size="default"
            className="mt-20 login-btn"
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Login"}
          </Button>
        </form>
      </section>
    </main>
  );
};

export default Login;
