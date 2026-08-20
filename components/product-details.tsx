import type { Product } from "@/lib/products/product";
import Image from "next/image";

// Presentational components accept the stable Product contract, never an external
// vendor type. A provider/schema change is therefore contained behind the BFF.
export function ProductDetails({ product }: { product: Product }) {
  return (
    <article className="product-details">
      <Image src={product.imageUrl} alt="" width={420} height={340} priority />
      <div>
        <p className="eyebrow">Normalized Product contract</p>
        <h1>{product.name}</h1>
        <p>{product.description}</p>
        <strong className="detail-price">${product.price.toFixed(2)}</strong>
      </div>
    </article>
  );
}
