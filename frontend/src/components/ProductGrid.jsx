import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProducts() {
      try {
        setLoading(true);
        setError("");
        // thanks to proxy this calls Django at http://127.0.0.1:8000/api/products/
        const res = await axios.get("/api/products/");
        setProducts(res.data);
      } catch (err) {
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    }

    fetchProducts();
  }, []);

  if (loading) {
    return <p style={{ padding: "2rem" }}>Loading colorful products… 🌈</p>;
  }

  if (error) {
    return (
      <p style={{ padding: "2rem", color: "red", fontWeight: "bold" }}>
        {error}
      </p>
    );
  }

  return (
    <div
      style={{
        padding: "2rem",
        background: "linear-gradient(180deg, #ffecd2 0%, #fcb69f 100%)",
        minHeight: "calc(100vh - 80px)",
      }}
    >
      <h2 style={{ marginBottom: "1rem", color: "#333" }}>
        🛍️ Latest Products (Auto-loaded from Public API)
      </h2>
      <div
        style={{
          display: "grid",
          gap: "1.2rem",
          gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
        }}
      >
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
