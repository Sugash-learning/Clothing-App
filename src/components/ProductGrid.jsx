// src/components/ProductGrid.jsx
import ProductCard from "./ProductCard";

export default function ProductGrid({ products }) {
  return (
    <section id="top-picks">
      <div className="section-heading">
        <h2>Top Picks</h2>
        <span>Curated tees for your daily rotation</span>
      </div>
      <div className="product-grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
