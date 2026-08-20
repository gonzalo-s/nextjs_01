import "server-only";

import type { DummyJsonProduct, DummyJsonProductsResponse } from "./external-product";

const PRODUCTS_API_URL = "https://dummyjson.com/products";

export class ExternalProductsApiError extends Error {}

async function fetchFromProductsApi<T>(url: string): Promise<T> {
  // BREAKPOINT 3 (list): this is the outbound collection HTTP request.
  // Server-side fetching hides the provider URL and leaves room for credentials,
  // resilience, observability, or vendor replacement without changing the UI.
  const response = await fetch(url, { next: { revalidate: 300 } });

  if (!response.ok) {
    throw new ExternalProductsApiError(
      `Products provider failed with ${response.status}`,
    );
  }

  return response.json() as Promise<T>;
}

export function fetchExternalProducts(): Promise<DummyJsonProductsResponse> {
  return fetchFromProductsApi(`${PRODUCTS_API_URL}?limit=12`);
}

export async function fetchExternalProduct(id: string): Promise<DummyJsonProduct | null> {
  // BREAKPOINT 3 (detail): this is the outbound single-product HTTP request.
  const response = await fetch(`${PRODUCTS_API_URL}/${encodeURIComponent(id)}`, {
    next: { revalidate: 300 },
  });

  if (response.status === 404) return null;
  if (!response.ok) {
    throw new ExternalProductsApiError(
      `Products provider failed with ${response.status}`,
    );
  }

  return response.json() as Promise<DummyJsonProduct>;
}
