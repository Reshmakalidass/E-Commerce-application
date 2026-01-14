import products from "../data/products";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

export default function Home() {
  const [search, setSearch] = useState("");

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        placeholder="Search products..."
        onChange={e => setSearch(e.target.value)}
      />
      <div className="grid">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </>
  );
}
