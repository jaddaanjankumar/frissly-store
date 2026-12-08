import { Link } from "react-router-dom";
import { FaSearch, FaShoppingCart, FaUser } from "react-icons/fa";

function Navbar({ cartCount = 0, user, onLogout }) {
  return (
    <nav className="navbar">
      <div className="logo">
        <Link to="/">
          <h1>
            Frissly<span>.</span>
          </h1>
        </Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      <div className="nav-search">
        <input type="text" placeholder="Search products..." />
        <button type="button">
          <FaSearch />
        </button>
      </div>

      <div className="nav-actions">
        {user ? (
          <>
            <span className="nav-user">
              <FaUser /> {user.name}
            </span>

            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">
              <FaUser /> Login
            </Link>

            <Link to="/register">Register</Link>
          </>
        )}

        <Link to="/cart" className="cart-link">
          <FaShoppingCart />
          Cart
          <span className="cart-badge">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
