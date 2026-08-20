# Next.js App Router + BFF learning example

A deliberately small ecommerce-style application for studying React Server Components, App Router routing, BFFs, integration boundaries, and frontend data contracts. It uses Next.js 16.3.0, TypeScript, and the public no-auth [DummyJSON products API](https://dummyjson.com/docs/products).

## Run it

```bash
npm install
npm run dev
```

Open `http://localhost:3000/products`. Useful HTTP BFF examples are `http://localhost:3000/api/products` and `http://localhost:3000/api/products/1`.

## The important files

```text
app/
  products/page.tsx              Server Component: product list route
  products/[id]/page.tsx         Server Component: dynamic detail route
  api/products/route.ts          HTTP BFF option: list Route Handler
  api/products/[id]/route.ts     HTTP BFF option: detail Route Handler
components/
  architecture-toggle.tsx        Client Component (the only `use client` file)
  product-list.tsx               Presentational Server Component
  product-card.tsx               Presentational Server Component
  product-details.tsx            Presentational Server Component
lib/products/
  external-product.ts            External provider types
  dummy-json-client.ts           External API integration
  product-mapper.ts              Normalization/adapter
  product.ts                     Frontend-owned Product data contract
  products-service.ts            Reusable server-side BFF service
```

## Request architecture

```text
External Products API
↓
Integration / BFF layer
↓
Normalization / mapping
↓
Product data contract
↓
Next.js Server Component
↓
Presentational UI components
```

The arrows above describe the dependency/data flow from upstream to UI. From the request's point of view, read it in reverse: browser → Server Component → BFF service → integration → external API, then the normalized result flows back down to the UI.

`Product` is a frontend-owned contract. DummyJSON returns fields such as `title`, `thumbnail`, `category`, `rating`, `stock`, and `images`. The mapper keeps only what this UI needs, renames provider vocabulary, and converts the numeric ID to a string. This is the interview idea: **the BFF normalizes data from external services into a clean data contract for the frontend**. If the provider changes, the integration and mapper absorb that change instead of every component changing.

## Direct server call versus Route Handler

Both pages call `getProducts`/`getProduct` directly. A Server Component already executes on the server, so making an HTTP request to its own `/api/products` handler would add serialization, networking, and another error boundary for no architectural benefit. Directly calling the shared server-side service is the normal in-process path:

```text
Server Component → products-service → DummyJSON client → DummyJSON
```

The Route Handlers are still useful. They expose the same BFF contract over HTTP for a Client Component, mobile application, webhook consumer, or another frontend that cannot import server-only code:

```text
HTTP consumer → /api/products → products-service → DummyJSON client → DummyJSON
```

Both entry points reuse the service, mapper, and contract; business/integration behavior is not duplicated. The `server-only` imports also make accidental use of BFF modules in a Client Component fail at build time.

## Server and Client Components

Files in `app/` and components without `"use client"` are Server Components by default. The listing/detail pages fetch on the server, while the card/list/detail components are server-compatible presentation only. `architecture-toggle.tsx` is the sole Client Component because its button needs `useState` and an `onClick` browser event. A Client Component is not inherently where data fetching belongs.

## How this maps to composable commerce and MACH

In a real composable-commerce platform, the BFF can orchestrate several independently deployable API-first services:

```text
                ┌→ commercetools
Next.js → BFF ──┼→ Contentstack
                ├→ Algolia
                └→ Payment / other services
```

For example, it might combine commercetools product/price data, Contentstack editorial content, and Algolia search results into a single `ProductPage` contract. The UI stays focused on rendering that contract. This supports MACH ideas: microservice-based capabilities, API-first communication, cloud-native operation, and a headless presentation layer. This demo has one upstream service, so it shows normalization but only hints at multi-service orchestration.

## Follow one detail request in VS Code

Start `npm run dev`, open `/products/1`, and use VS Code's JavaScript Debug Terminal (or a Node launch configuration for the Next dev process). Set breakpoints on the statements marked in code:

1. `BREAKPOINT 1 (detail)` — `app/products/[id]/page.tsx`, on `await getProduct(id)`.
2. `BREAKPOINT 2 (detail)` — `lib/products/products-service.ts`, on `await fetchExternalProduct(id)`.
3. `BREAKPOINT 3 (detail)` — `lib/products/dummy-json-client.ts`, on the `fetch(...)` inside `fetchExternalProduct`.
4. `BREAKPOINT 4` — `lib/products/product-mapper.ts`, on `return {` inside `toProduct`.
5. Back in `app/products/[id]/page.tsx`, step over the service call and inspect `product` immediately before `<ProductDetails product={product} />`.
6. `components/product-details.tsx` — on the component's `return (` to inspect the contract at the presentation boundary.

For a list request, use the list-labeled Breakpoints 1 and 2; the shared mapper breakpoint will be hit once per product.

## Seven-step walkthrough

1. The request starts in `app/products/page.tsx` or `app/products/[id]/page.tsx`.
2. The Server Component requests product data from `products-service.ts`.
3. That BFF/integration path calls DummyJSON through `dummy-json-client.ts`.
4. `product-mapper.ts` normalizes each external response.
5. The BFF returns our `Product` data contract.
6. The Server Component passes `Product` values to a presentation component.
7. The UI renders without knowing anything about DummyJSON or its schema.
