// src/pages/Shop.jsx
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Shop() {
  return (
    <div>
      <div className="section-heading">
        <h2>All Tees</h2>
        <span>Filter by mood, not just size.</span>
      </div>
      <ProductGrid products={products} />
    </div>
  );
}
