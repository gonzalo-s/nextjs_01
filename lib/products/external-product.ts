// External types document the provider's vocabulary and remain isolated here.
// DummyJSON contains many fields our UI does not need; a representative subset is
// shown to make the boundary visible without modeling its entire large schema.
export type DummyJsonProduct = {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  category: string;
  rating: number;
  stock: number;
  brand?: string;
  images: string[];
};

export type DummyJsonProductsResponse = {
  products: DummyJsonProduct[];
  total: number;
  skip: number;
  limit: number;
};
