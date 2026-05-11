import { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import { login } from "../api/movieApi";
import { setAuthSession } from "../utils/auth";

export default function LoginPage() {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await login({ userId, password });
      setAuthSession(data);

      if (data.user.role === "admin") {
        navigate("/admin");
      } else if (data.user.role === "owner") {
        navigate("/owner");
      } else {
        navigate("/");
      }
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container form-wrap">
        <h2 className="page-title">Login</h2>
        <p className="page-subtitle">Admin/Owner use seeded accounts. Customers register first.</p>
        <form className="summary-card" onSubmit={handleSubmit}>
          <label>User ID / Email</label>
          <input
            className="search-input"
            type="text"
            value={userId}
            onChange={(event) => setUserId(event.target.value)}
            required
          />
          <label>Password</label>
          <input
            className="search-input"
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          {error ? <p className="error-text">{error}</p> : null}
          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </button>
          <p className="page-subtitle">
            New customer? <Link to="/register">Register here</Link>
          </p>
        </form>
      </div>
    </Layout>
  );
}
