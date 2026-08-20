import type { Product } from "@/lib/products/product";
import { ProductCard } from "./product-card";

type ProductListProps = {
  products: Product[];
};

// A presentation-only Server Component: it knows how to arrange Product values,
// but it does not know where they came from and performs no data fetching.
export function ProductList({ products }: ProductListProps) {
  return (
    <div className="product-grid">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
