import Link from "next/link";

export default function ProductNotFound() {
  return (
    <section className="page-shell">
      <h1>Product not found</h1>
      <p>The upstream catalog did not contain that product.</p>
      <Link href="/products">Return to products</Link>
    </section>
  );
}
