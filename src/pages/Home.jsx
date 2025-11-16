// src/pages/Home.jsx
import Hero from "../components/Hero";
import ProductGrid from "../components/ProductGrid";
import { products } from "../data/products";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductGrid products={products.slice(0, 4)} />
    </>
  );
}
