import { Product, ProductsResponse, CategoryList } from "@/types";

const BASE_URL =process.env.BASE_URL 

async function fetcher<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    next: { revalidate: 3600 },
  });

  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }

  return res.json();
}

export async function getProducts(
  limit = 20,
  skip = 0
): Promise<ProductsResponse> {
  return fetcher<ProductsResponse>(
    `/products?limit=${limit}&skip=${skip}&select=id,title,price,discountPercentage,rating,thumbnail,category,brand,stock,availabilityStatus`
  );
}

export async function getProduct(id: number): Promise<Product> {
  return fetcher<Product>(`/products/${id}`);
}

export async function searchProducts(
  query: string,
  limit = 20,
  skip = 0
): Promise<ProductsResponse> {
  return fetcher<ProductsResponse>(
    `/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`
  );
}

export async function getCategories(): Promise<CategoryList[]> {
  return fetcher<CategoryList[]>("/products/categories");
}

export async function getProductsByCategory(
  category: string,
  limit = 20,
  skip = 0
): Promise<ProductsResponse> {
  return fetcher<ProductsResponse>(
    `/products/category/${encodeURIComponent(category)}?limit=${limit}&skip=${skip}`
  );
}

export async function sortProducts(
  sortBy: string,
  order: "asc" | "desc" = "asc",
  limit = 20,
  skip = 0
): Promise<ProductsResponse> {
  return fetcher<ProductsResponse>(
    `/products?sortBy=${sortBy}&order=${order}&limit=${limit}&skip=${skip}`
  );
}

export async function getMostPopularProduct(): Promise<Product> {
  const data = await fetcher<ProductsResponse>(
    `/products?sortBy=rating&order=desc&limit=1`
  );
  return data.products[0];
}
