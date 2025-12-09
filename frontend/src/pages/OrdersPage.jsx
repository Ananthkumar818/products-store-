import { useEffect, useState } from "react";
import api from "../api";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function OrdersPage() {
  const { isAuthenticated } = useAuth();
  const [orders, setOrders] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    async function loadOrders() {
      const res = await api.get("/api/orders/my/");
      setOrders(res.data);
    }

    loadOrders();
  }, [isAuthenticated, navigate]);

  return (
    <div style={{ padding: "2rem" }}>
      <h2>📦 Your Orders</h2>
      {orders.length === 0 && <p>No orders yet.</p>}

      <div style={{ display: "grid", gap: "1rem", marginTop: "1rem" }}>
        {orders.map((order) => (
          <div
            key={order.id}
            style={{
              background: "white",
              borderRadius: "12px",
              padding: "1rem",
              boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
            }}
          >
            <div>
              <strong>Order #{order.id}</strong> –{" "}
              {new Date(order.created_at).toLocaleString()}
            </div>
            <div>Total: ₹{order.total_amount}</div>
            <div>
              Ship to: {order.address_line}, {order.city} {order.pincode}
            </div>
            <ul style={{ marginTop: "0.5rem" }}>
              {order.items.map((item, i) => (
                <li key={i}>
                  {item.title} x {item.quantity} (₹{item.price})
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
