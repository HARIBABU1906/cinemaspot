import { Link, useNavigate } from "react-router-dom";
import { getCurrentUser, logoutUser } from "../utils/auth";

export default function Layout({ children }) {
  const user = getCurrentUser();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <div className="app-shell">
      <header className="top-nav">
        <Link className="brand" to="/">
          Movies Fly
        </Link>
        <nav className="top-nav-links">
          <Link className="nav-link" to="/home">
            Home
          </Link>
          <Link className="nav-link" to="/about">
            About
          </Link>
          <Link className="nav-link" to="/contact">
            Contact Us
          </Link>
        </nav>
        <div className="top-nav-actions">
          {user?.role === "admin" && (
            <Link className="link-btn" to="/admin">
              Admin
            </Link>
          )}
          {user?.role === "owner" && (
            <Link className="link-btn" to="/owner">
              Owner Panel
            </Link>
          )}
          {!user ? (
            <>
              <Link className="link-btn" to="/register">
                Register
              </Link>
              <Link className="link-btn" to="/login">
                Login
              </Link>
            </>
          ) : (
            <button className="secondary-btn" type="button" onClick={handleLogout}>
              Logout ({user.userId})
            </button>
          )}
        </div>
      </header>
      <div className="app-shell-inner">{children}</div>
    </div>
  );
}
