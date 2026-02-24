import { Link, useNavigate } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const name = localStorage.getItem("username");
  const role = localStorage.getItem("role");
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    localStorage.removeItem("cart");
    navigate("/");
  };

  return (
    <>
      <header>
        <h1>🛍️ KL University Shop</h1>

        <nav className="col">
          <Link to="/">Home</Link>

          {/* USER NAVIGATION */}
          {isLoggedIn === "true" && role === "user" && (
            <>
              <Link to="/product1">Products</Link>
              <Link to="/cart">Cart</Link>
            </>
          )}

          {/* ADMIN NAVIGATION */}
          {isLoggedIn === "true" && role === "admin" && (
            <Link to="/admin">Admin</Link>
          )}

          {/* LOGIN (only if not logged in) */}
          {!isLoggedIn && <Link to="/login">Login</Link>}
        </nav>

        <div id="user-display">
          {name ? `Welcome, ${name} (${role})` : ""}
        </div>

        {isLoggedIn === "true" && (
          <button className="logout" onClick={handleLogout}>
            Logout
          </button>
        )}
      </header>
    </>
  );
}

export default Header;