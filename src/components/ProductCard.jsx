// src/components/ProductCard.jsx
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <div
        className="product-thumb"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-meta">
        <div>
          <div className="product-name">{product.name}</div>
          <div className="product-tag">{product.tag}</div>
        </div>
        <div className="product-price">₹{product.price.toLocaleString("en-IN")}</div>
      </div>

      <div className="product-actions">
        <button
          className="btn-small primary"
          onClick={() => addToCart(product)}
        >
          Add to cart
        </button>
        <button
          className="btn-small"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          View
        </button>
      </div>
    </article>
  );
}
