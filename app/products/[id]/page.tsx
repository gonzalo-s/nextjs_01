import { ProductDetails } from "@/components/product-details";
import { ProductNotFoundError, getProduct } from "@/lib/products/products-service";
import Link from "next/link";
import { notFound } from "next/navigation";

// This dynamic-route page is also a Server Component. In modern App Router,
// dynamic route params are asynchronous and are awaited before use.
export const dynamic = "force-dynamic";

type ProductPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;

  try {
    // BREAKPOINT 1 (detail): follow one request from this call into the BFF service.
    const product = await getProduct(id);

    return (
      <section className="page-shell">
        <Link href="/products" className="back-link">
          ← All products
        </Link>
        <ProductDetails product={product} />
      </section>
    );
  } catch (error) {
    if (error instanceof ProductNotFoundError) notFound();
    throw error;
  }
}
