// src/pages/ProductDetail.jsx
import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addToCart } = useCart();

  if (!product) return <p>Product not found.</p>;

  return (
    <div className="cart-page">
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1.4fr", gap: "1.5rem" }}>
        <div>
          <img
            src={product.image}
            alt={product.name}
            style={{
              width: "100%",
              borderRadius: "1.1rem",
              objectFit: "cover",
            }}
          />
        </div>
        <div>
          <h2>{product.name}</h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{product.description}</p>
          <p style={{ marginTop: "0.5rem", fontWeight: 600, fontSize: "1.1rem", color: "var(--accent)" }}>
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <div style={{ marginTop: "1rem", fontSize: "0.85rem" }}>
            <div>Available colors: {product.colors.join(", ")}</div>
            <div>Sizes: {product.sizes.join(" · ")}</div>
          </div>

          <div style={{ marginTop: "1.5rem", display: "flex", gap: "0.75rem" }}>
            <button className="btn-primary" onClick={() => addToCart(product)}>
              Add to cart
            </button>
            <button className="btn-ghost">Add to wishlist</button>
          </div>
        </div>
      </div>
    </div>
  );
}
