import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import api from "../api";

export default function PaymentPage() {
  const { items, total, clearCart } = useCart();
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    address_line: "",
    city: "",
    pincode: "",
    card_number: "",
    expiry: "",
    cvv: "",
  });

  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");

  // 1) If not logged in, show message (don't leave page blank)
  if (!isAuthenticated) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>Please login to continue to payment 🔐</h2>
        <Link to="/login">Go to Login</Link>
      </div>
    );
  }

  // 2) If cart empty, show message
  if (items.length === 0) {
    return (
      <div style={{ padding: "2rem" }}>
        <h2>No items to pay for 🛒</h2>
        <Link to="/">← Back to shop</Link>
      </div>
    );
  }

  // 3) Handle form input
  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  }

  // 4) Submit payment + create order
  async function handleSubmit(e) {
    e.preventDefault();
    setProcessing(true);
    setError("");

    try {
      const payload = {
        name: form.name || user?.username || "",
        email: form.email || "",
        address_line: form.address_line,
        city: form.city,
        pincode: form.pincode,
        total: total.toFixed(2),
        items: items.map((i) => ({
          id: i.id,
          title: i.title,
          price: i.price,
          quantity: i.quantity,
          image: i.image,
        })),
      };

      await api.post("/api/orders/", payload);

      alert("Order placed successfully! ✅");
      clearCart();
      navigate("/orders");
    } catch (err) {
      console.error("Payment / order error:", err);
      setError("Payment / order failed. Check console for details.");
    } finally {
      setProcessing(false);
    }
  }

  // 5) ***** THIS IS THE MAIN JSX – what actually shows on the screen *****
  return (
    <div
      style={{
        padding: "2rem",
        minHeight: "calc(100vh - 80px)",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "linear-gradient(180deg, #fdfbfb 0%, #ebedee 100%)",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          background: "white",
          padding: "2rem",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
          maxWidth: "420px",
          width: "100%",
        }}
      >
        <h2>💳 Payment</h2>
        <p>
          Hello <strong>{user?.username}</strong>, total to pay is{" "}
          <strong>₹{total.toFixed(2)}</strong>
        </p>

        <div style={{ marginTop: "1rem" }}>
          <label>
            Name
            <input
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "0.4rem", marginTop: "0.2rem" }}
            />
          </label>
        </div>

        <div style={{ marginTop: "0.5rem" }}>
          <label>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "0.4rem", marginTop: "0.2rem" }}
            />
          </label>
        </div>

        <div style={{ marginTop: "0.5rem" }}>
          <label>
            Address
            <input
              name="address_line"
              type="text"
              value={form.address_line}
              onChange={handleChange}
              required
              style={{ width: "100%", padding: "0.4rem", marginTop: "0.2rem" }}
            />
          </label>
        </div>

        <div
          style={{
            marginTop: "0.5rem",
            display: "flex",
            gap: "0.5rem",
          }}
        >
          <label style={{ flex: 1 }}>
            City
            <input
              name="city"
              type="text"
              value={form.city}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.2rem",
              }}
            />
          </label>
          <label style={{ flex: 1 }}>
            Pincode
            <input
              name="pincode"
              type="text"
              value={form.pincode}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.2rem",
              }}
            />
          </label>
        </div>

        <hr style={{ margin: "1rem 0" }} />

        <div style={{ marginTop: "0.5rem" }}>
          <label>
            Card Number (demo)
            <input
              name="card_number"
              type="text"
              value={form.card_number}
              onChange={handleChange}
              required
              placeholder="4111 1111 1111 1111"
              style={{ width: "100%", padding: "0.4rem", marginTop: "0.2rem" }}
            />
          </label>
        </div>

        <div
          style={{
            marginTop: "0.5rem",
            display: "flex",
            gap: "0.5rem",
          }}
        >
          <label style={{ flex: 1 }}>
            Expiry
            <input
              name="expiry"
              type="text"
              value={form.expiry}
              onChange={handleChange}
              required
              placeholder="12/29"
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.2rem",
              }}
            />
          </label>
          <label style={{ flex: 1 }}>
            CVV
            <input
              name="cvv"
              type="password"
              value={form.cvv}
              onChange={handleChange}
              required
              placeholder="123"
              style={{
                width: "100%",
                padding: "0.4rem",
                marginTop: "0.2rem",
              }}
            />
          </label>
        </div>

        {error && (
          <p style={{ color: "red", marginTop: "0.5rem" }}>{error}</p>
        )}

        <button
          type="submit"
          disabled={processing}
          style={{
            marginTop: "1rem",
            width: "100%",
            padding: "0.6rem",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(90deg, #36d1dc 0%, #5b86e5 50%, #a8ff78 100%)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          {processing ? "Processing..." : "Pay & Place Order"}
        </button>
      </form>
    </div>
  );
}
