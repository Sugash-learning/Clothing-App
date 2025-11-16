// src/pages/Cart.jsx
import { useCart } from "../context/CartContext";

export default function Cart() {
  const { items, totals, updateQty, removeFromCart, clearCart } = useCart();

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your cart is empty</h2>
        <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
          Start with a Midnight Orbit tee. You know you want to. 😉
        </p>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Cart</h2>
      {items.map((item) => (
        <div key={item.id} className="cart-item">
          <img src={item.image} alt={item.name} />
          <div>
            <div className="cart-item-name">{item.name}</div>
            <div className="cart-item-meta">
              ₹{item.price.toLocaleString("en-IN")} · {item.tag}
            </div>
            <div className="cart-qty-controls">
              <button onClick={() => updateQty(item.id, item.qty - 1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
            </div>
            <div className="cart-remove" onClick={() => removeFromCart(item.id)}>
              Remove
            </div>
          </div>
          <div style={{ fontSize: "0.9rem", fontWeight: 600 }}>
            ₹{(item.price * item.qty).toLocaleString("en-IN")}
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <div>
          <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Subtotal</div>
          <div style={{ fontSize: "1.1rem", fontWeight: 600 }}>
            ₹{totals.subtotal.toLocaleString("en-IN")}
          </div>
        </div>
        <div style={{ display: "flex", gap: "0.5rem" }}>
          <button className="btn-ghost" onClick={clearCart}>
            Clear
          </button>
          <button className="btn-primary">Checkout (mock)</button>
        </div>
      </div>
    </div>
  );
}
