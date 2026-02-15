import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct } from "@/lib/api";
import ProductImageGallery from "@/components/product/ProductImageGallery";
import Rating from "@/components/ui/Rating";
import Badge from "@/components/ui/Badge";
import AddToCartButton from "./AddToCartButton";
import {
  formatPrice,
  calculateDiscountedPrice,
  getStockStatus,
} from "@/lib/utils";

interface ProductPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const product = await getProduct(Number(id));
    return {
      title: `${product.title} - ShopHub`,
      description: product.description,
    };
  } catch {
    return { title: "Product Not Found - ShopHub" };
  }
}

export default async function ProductDetailPage({
  params,
}: ProductPageProps) {
  const { id } = await params;
  let product;

  try {
    product = await getProduct(Number(id));
  } catch {
    notFound();
  }

  const discountedPrice = calculateDiscountedPrice(
    product.price,
    product.discountPercentage
  );
  const stockStatus = getStockStatus(product.stock);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
        <a href="/" className="hover:text-indigo-600">
          Home
        </a>
        <span>/</span>
        <a href="/products" className="hover:text-indigo-600">
          Products
        </a>
        <span>/</span>
        <a
          href={`/categories/${product.category}`}
          className="hover:text-indigo-600 capitalize"
        >
          {product.category}
        </a>
        <span>/</span>
        <span className="text-gray-900 font-medium truncate">
          {product.title}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        {/* Images */}
        <ProductImageGallery images={product.images} title={product.title} />

        {/* Details */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-indigo-600 font-medium uppercase tracking-wide mb-1">
              {product.brand || product.category}
            </p>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
              {product.title}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <Rating value={product.rating} size="md" />
            <span className="text-sm text-gray-500">
              ({product.reviews.length} reviews)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3">
            <span className="text-3xl font-bold text-gray-900">
              {formatPrice(discountedPrice)}
            </span>
            {product.discountPercentage > 5 && (
              <>
                <span className="text-lg text-gray-400 line-through">
                  {formatPrice(product.price)}
                </span>
                <Badge variant="error">
                  -{Math.round(product.discountPercentage)}%
                </Badge>
              </>
            )}
          </div>

          {/* Description */}
          <p className="text-gray-600 leading-relaxed">
            {product.description}
          </p>

          {/* Stock & Info */}
          <div className="space-y-3 border-t border-b border-gray-100 py-4">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Availability</span>
              <span className={`font-medium ${stockStatus.color}`}>
                {stockStatus.label} ({product.stock} left)
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">SKU</span>
              <span className="text-gray-900">{product.sku}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Shipping</span>
              <span className="text-gray-900">
                {product.shippingInformation}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Return Policy</span>
              <span className="text-gray-900">{product.returnPolicy}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Warranty</span>
              <span className="text-gray-900">
                {product.warrantyInformation}
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>

          {/* Add to Cart */}
          <AddToCartButton product={product} />
        </div>
      </div>

      {/* Reviews */}
      {product.reviews.length > 0 && (
        <section className="mt-16">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Customer Reviews ({product.reviews.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-medium text-gray-900">
                      {review.reviewerName}
                    </p>
                    <p className="text-xs text-gray-400">
                      {new Date(review.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                  <Rating value={review.rating} size="sm" showValue={false} />
                </div>
                <p className="text-sm text-gray-600">{review.comment}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
