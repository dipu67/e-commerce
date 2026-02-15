import { Metadata } from "next";
import Link from "next/link";
import { getProductsByCategory } from "@/lib/api";
import ProductGrid from "@/components/product/ProductGrid";
import Pagination from "@/components/ui/Pagination";

const PRODUCTS_PER_PAGE = 12;

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const name = slug.replace(/-/g, " ");
  return {
    title: `${name.charAt(0).toUpperCase() + name.slice(1)} - ShopHub`,
    description: `Browse ${name} products at ShopHub.`,
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const resolvedSearchParams = await searchParams;
  const page = Math.max(1, Number(resolvedSearchParams.page) || 1);
  const skip = (page - 1) * PRODUCTS_PER_PAGE;

  const data = await getProductsByCategory(slug, PRODUCTS_PER_PAGE, skip);
  const totalPages = Math.ceil(data.total / PRODUCTS_PER_PAGE);
  const categoryName = slug.replace(/-/g, " ");

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-indigo-600">
          Home
        </Link>
        <span>/</span>
        <Link href="/categories" className="hover:text-indigo-600">
          Categories
        </Link>
        <span>/</span>
        <span className="text-gray-900 font-medium capitalize">
          {categoryName}
        </span>
      </nav>

      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 capitalize">
          {categoryName}
        </h1>
        <p className="mt-1 text-gray-500">
          {data.total} product{data.total !== 1 ? "s" : ""} found
        </p>
      </div>

      <ProductGrid products={data.products} />

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        basePath={`/categories/${slug}`}
      />
    </div>
  );
}
