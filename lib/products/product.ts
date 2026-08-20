// This is the frontend data contract: the small, stable shape our UI is allowed
// to depend on. It is owned by this application rather than by an API vendor.
export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
};
