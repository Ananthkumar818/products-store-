import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

export default function Navbar() {
  const { items, total } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const count = items.reduce((sum, p) => sum + p.quantity, 0);

  return (
    <nav
      style={{
        background: "linear-gradient(90deg, #ff6a88, #ffcc70)",
        padding: "1rem 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        color: "white",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
      }}
    >
      <Link to="/" style={{ textDecoration: "none", color: "white" }}>
        <h1 style={{ margin: 0 }}>🌈 Colorful Shop</h1>
      </Link>

      <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
        <Link
          to="/orders"
          style={{ color: "white", textDecoration: "none", fontWeight: 600 }}
        >
          Orders
        </Link>

        {isAuthenticated ? (
          <>
            <span>{user?.username}</span>
            <button
              onClick={logout}
              style={{
                border: "none",
                borderRadius: "999px",
                padding: "0.3rem 0.8rem",
                cursor: "pointer",
              }}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/login"
            style={{ color: "white", textDecoration: "none", fontWeight: 600 }}
          >
            Login
          </Link>
        )}

        <Link
          to="/cart"
          style={{ textDecoration: "none", color: "white", fontWeight: 600 }}
        >
          <span style={{ marginRight: "1rem" }}>Items: {count}</span>
          <span>Total: ₹{total.toFixed(2)}</span>
        </Link>
      </div>
    </nav>
  );
}
