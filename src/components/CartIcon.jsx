// src/components/CartIcon.jsx
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function CartIcon() {
  const { totals } = useCart();
  const navigate = useNavigate();

  return (
    <button className="nav-icon-btn" onClick={() => navigate("/cart")}>
      🛒
      <span className="badge">{totals.count}</span>
    </button>
  );
}
