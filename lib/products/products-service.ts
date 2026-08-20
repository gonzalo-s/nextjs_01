import "server-only";

import { fetchExternalProduct, fetchExternalProducts } from "./dummy-json-client";
import type { Product } from "./product";
import { toProduct } from "./product-mapper";

export class ProductNotFoundError extends Error {}

// The BFF responsibility starts here. Pages ask for frontend concepts; this service
// coordinates the integration and normalization layers and returns only our contract.
export async function getProducts(): Promise<Product[]> {
  // BREAKPOINT 2 (list): step into the vendor integration from the BFF boundary.
  const response = await fetchExternalProducts();
  return response.products.map(toProduct);
}

export async function getProduct(id: string): Promise<Product> {
  // BREAKPOINT 2 (detail): the page knows this function, not the external API.
  const externalProduct = await fetchExternalProduct(id);

  if (!externalProduct) throw new ProductNotFoundError(`No product with id ${id}`);

  return toProduct(externalProduct);
}
