import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartPage() {
  const {
    items,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();
  const navigate = useNavigate();

  if (items.length === 0) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Your cart is empty 🛒</h2>
        <Link to="/">← Go back to shopping</Link>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "2rem",
        background: "linear-gradient(180deg, #e0c3fc 0%, #8ec5fc 100%)",
        minHeight: "calc(100vh - 80px)",
      }}
    >
      <h2 style={{ marginBottom: "1rem" }}>🛍️ Your Cart</h2>

      <div style={{ display: "grid", gap: "1rem" }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "1rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <img
                src={item.image}
                alt={item.title}
                style={{ width: "60px", height: "60px", objectFit: "contain" }}
              />
              <div>
                <div style={{ fontWeight: "bold" }}>{item.title}</div>
                <div>₹{item.price}</div>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <button onClick={() => decreaseQuantity(item.id)}>−</button>
              <span>{item.quantity}</span>
              <button onClick={() => increaseQuantity(item.id)}>＋</button>
            </div>

            <div style={{ textAlign: "right" }}>
              <div>Subtotal: ₹{(item.price * item.quantity).toFixed(2)}</div>
              <button
                onClick={() => removeFromCart(item.id)}
                style={{ marginTop: "0.5rem", cursor: "pointer" }}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: "2rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <button
          onClick={clearCart}
          style={{
            padding: "0.6rem 1.2rem",
            borderRadius: "999px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Clear Cart
        </button>

        <div style={{ textAlign: "right" }}>
          <div style={{ fontSize: "1.2rem", fontWeight: "bold" }}>
            Total: ₹{total.toFixed(2)}
          </div>
          <button
            onClick={() => navigate("/payment")}
            style={{
              marginTop: "0.5rem",
              padding: "0.6rem 1.5rem",
              borderRadius: "999px",
              border: "none",
              background:
                "linear-gradient(90deg, #36d1dc 0%, #5b86e5 50%, #a8ff78 100%)",
              color: "white",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Proceed to Payment →
          </button>
        </div>
      </div>
    </div>
  );
}
