import type { Product } from "@/lib/products/product";
import Image from "next/image";
import Link from "next/link";

type ProductCardProps = {
  product: Product;
};

// This stays a Server Component because links and display markup need no browser
// state or event handlers. It depends only on our frontend-facing data contract.
export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="product-card">
      <Image src={product.imageUrl} alt="" width={220} height={180} />
      <div>
        <h2>{product.name}</h2>
        <p className="description">{product.description}</p>
        <div className="card-footer">
          <strong>${product.price.toFixed(2)}</strong>
          <Link href={`/products/${product.id}`}>View details →</Link>
        </div>
      </div>
    </article>
  );
}
