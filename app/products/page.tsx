import { getProducts, searchProducts } from "@/lib/api";
import ProductGrid from "@/components/product/ProductGrid";
import Pagination from "@/components/ui/Pagination";

const PRODUCTS_PER_PAGE = 12;

interface ProductsPageProps {
  searchParams: Promise<{ page?: string; q?: string }>;
}

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const query = params.q || "";
  const skip = (page - 1) * PRODUCTS_PER_PAGE;

  const data = query
    ? await searchProducts(query, PRODUCTS_PER_PAGE, skip)
    : await getProducts(PRODUCTS_PER_PAGE, skip);

  const totalPages = Math.ceil(data.total / PRODUCTS_PER_PAGE);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Page Header */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          {query ? `Search results for "${query}"` : "All Products"}
        </h1>
        <p className="mt-1 text-gray-500">
          {data.total} product{data.total !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* Products Grid */}
      <ProductGrid products={data.products} />

      {/* Pagination */}
      <Pagination
        currentPage={page}
        totalPages={totalPages}
        basePath="/products"
        searchParams={query ? { q: query } : {}}
      />
    </div>
  );
}

export function generateMetadata() {
  return {
    title: "Products - ShopHub",
    description: "Browse our full catalog of amazing products.",
  };
}
