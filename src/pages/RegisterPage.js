import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/layout";
import { register } from "../api/movieApi";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const data = await register({ name, userId, password });
      setSuccess(data.message || "Registration successful. Please login.");
      setTimeout(() => navigate("/login"), 800);
    } catch (apiError) {
      setError(apiError?.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="container form-wrap">
        <h2 className="page-title">Customer Register</h2>
        <p className="page-subtitle">Create account first, then login to book tickets.</p>
        <form className="summary-card" onSubmit={handleSubmit}>
          <label>Name</label>
          <input
            className="search-input"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <label>Email / User ID</label>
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
            minLength={6}
            required
          />
          {error ? <p className="error-text">{error}</p> : null}
          {success ? <p className="success-text">{success}</p> : null}
          <button className="primary-btn" type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create Account"}
          </button>
          <p className="page-subtitle">
            Already registered? <Link to="/login">Login here</Link>
          </p>
        </form>
      </div>
    </Layout>
  );
}
