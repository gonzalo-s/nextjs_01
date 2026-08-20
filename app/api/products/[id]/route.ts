import { ProductNotFoundError, getProduct } from "@/lib/products/products-service";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;

  try {
    return Response.json(await getProduct(id));
  } catch (error) {
    if (error instanceof ProductNotFoundError) {
      return Response.json({ message: "Product not found" }, { status: 404 });
    }
    throw error;
  }
}
