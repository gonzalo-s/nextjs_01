import { getProducts } from "@/lib/products/products-service";

// Route Handlers expose an HTTP-shaped BFF endpoint. This is useful for Client
// Components, mobile apps, or third-party consumers that cannot import server code.
// It deliberately reuses the same service and Product contract as our pages.
export async function GET() {
  const products = await getProducts();
  return Response.json(products);
}
