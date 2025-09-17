import { Link } from "react-router-dom";
import "./Navbar.css";
import { useContext } from "react";
import { CityContext } from "../context/CityContext";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const { city } = useContext(CityContext);
  const { user, logout } = useContext(AuthContext);

  return (
    <nav
      className="navbar navbar-expand-lg border-bottom sticky-top"
      style={{ backgroundColor: "white", height: "4.4rem" }}
    >
      <div className="container-fluid d-flex justify-content-between align-items-center px-5">
        
        {/* Left Side */}
        <div className="d-flex align-items-center">
          <Link className="navbar-brand me-4" to="/">
            <img src="/media/logo.svg" alt="Taskora Logo" style={{ height: "40px" }} />

          </Link>
          <ul className="navbar-nav d-flex flex-row gap-4">
            <li className="nav-item" style={{ marginRight: "2rem" }}>
              <Link className="nav-link" to={`/gigs/${city}`}>
                Gigs
              </Link>
            </li>
            <li className="nav-item" style={{ marginRight: "20rem" }}>
              <Link className="nav-link" to={`/services/${city}`}>
                Services
              </Link>
            </li>
            {city && (
              <li className="nav-item">
                <h2
                  className="text-info-emphasis"
                  style={{ fontFamily: "cursive" }}
                >
                  {/* {city} */}
                </h2>
              </li>
            )}
          </ul>
        </div>

        {/* Right Side */}
        <div className="d-flex align-items-center gap-3">
          {user ? (
            <>
              <span className="fw-bold text-primary">
                Hi, {user.username} 👋
              </span>
              <button
                onClick={logout}
                className="btn btn-outline-danger rounded-pill px-4"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="btn btn-outline-primary rounded-pill px-4"
              >
                Login
              </Link>
              <Link
                to="/signUp"
                className="btn btn-danger rounded-pill px-4"
              >
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
