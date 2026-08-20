import { ArchitectureToggle } from "@/components/architecture-toggle";
import { ProductList } from "@/components/product-list";
import { getProducts } from "@/lib/products/products-service";

// page.tsx is a Server Component by default: there is no "use client" directive.
// It can await server data, keeps integration details out of the browser bundle,
// and sends rendered HTML plus a small React Server Component payload to the UI.
export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  // BREAKPOINT 1 (list): a request enters the product-listing Server Component here.
  // Calling application code directly avoids an unnecessary HTTP hop back to this app.
  const products = await getProducts();

  return (
    <section className="page-shell">
      <div className="page-heading">
        <div>
          <p className="eyebrow">React Server Component</p>
          <h1>Products</h1>
          <p>Fetched on the server and rendered against our own Product contract.</p>
        </div>
        <ArchitectureToggle />
      </div>

      {/* This presentation component receives only our normalized contract. */}
      <ProductList products={products} />
    </section>
  );
}
