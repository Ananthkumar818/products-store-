import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <div
      style={{
        background: "linear-gradient(145deg, #f5f7fa, #c3cfe2)",
        borderRadius: "16px",
        padding: "1rem",
        boxShadow: "0 10px 20px rgba(0,0,0,0.15)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <img
          src={product.image}
          alt={product.title}
          style={{
            maxHeight: "160px",
            objectFit: "contain",
            marginBottom: "0.5rem",
          }}
        />
      </div>
      <h3
        style={{
          fontSize: "1rem",
          marginBottom: "0.25rem",
          color: "#333",
          minHeight: "3em",
        }}
      >
        {product.title}
      </h3>
      <p
        style={{
          fontSize: "0.8rem",
          color: "#555",
          maxHeight: "4em",
          overflow: "hidden",
        }}
      >
        {product.description}
      </p>
      <div
        style={{
          marginTop: "0.5rem",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <span
            style={{
              fontSize: "1.1rem",
              fontWeight: "bold",
              color: "#ff6a88",
            }}
          >
            ₹{product.price}
          </span>
          {product.rating && (
            <span style={{ marginLeft: "0.5rem", fontSize: "0.8rem" }}>
              ⭐ {product.rating}
            </span>
          )}
        </div>
        <button
          onClick={() => addToCart(product)}
          style={{
            padding: "0.4rem 0.8rem",
            borderRadius: "999px",
            border: "none",
            background:
              "linear-gradient(90deg, #36d1dc 0%, #5b86e5 50%, #a8ff78 100%)",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
