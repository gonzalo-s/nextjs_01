import type { DummyJsonProduct } from "./external-product";
import type { Product } from "./product";

// BREAKPOINT 4: normalization translates vendor fields into our own vocabulary.
// This adapter is an anti-corruption layer: UI code never learns that DummyJSON
// calls a product name "title", uses numeric IDs, or returns many unused fields.
export function toProduct(external: DummyJsonProduct): Product {
  return {
    id: String(external.id),
    name: external.title,
    description: external.description,
    price: external.price,
    imageUrl: external.thumbnail,
  };
}
