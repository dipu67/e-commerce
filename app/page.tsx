import Link from "next/link";
import Image from "next/image";
import { getProducts, getCategories, getMostPopularProduct } from "@/lib/api";
import ProductGrid from "@/components/product/ProductGrid";
import Rating from "@/components/ui/Rating";
import { formatPrice, calculateDiscountedPrice } from "@/lib/utils";
import HeroAddToCart from "./HeroAddToCart";

export default async function HomePage() {
  const [productsData, categories, popularProduct] = await Promise.all([
    getProducts(8),
    getCategories(),
    getMostPopularProduct(),
  ]);

  const discountedPrice = calculateDiscountedPrice(
    popularProduct.price,
    popularProduct.discountPercentage
  );

  return (
    <>
      {/* Hero Section — Most Popular Product */}
      <section className="relative bg-linear-to-br from-slate-900 via-indigo-950 to-purple-950 text-white overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-500/20 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-purple-500/20 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-150 bg-indigo-400/5 rounded-full blur-3xl" />
          {/* Grid pattern overlay */}
          <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-linear(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            {/* Left — Text Content */}
            <div className="order-2 lg:order-1 space-y-6">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 bg-linear-to-r from-amber-500/20 to-yellow-500/20 border border-amber-400/30 backdrop-blur-sm text-sm font-semibold px-4 py-2 rounded-full text-amber-200">
                <svg className="w-4 h-4 text-amber-400 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                #1 Most Popular
              </div>

              {/* Title */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
                <span className="bg-linear-to-r from-white via-white to-indigo-200 bg-clip-text text-transparent">
                  {popularProduct.title}
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-indigo-200/80 max-w-lg leading-relaxed line-clamp-3">
                {popularProduct.description}
              </p>

              {/* Rating & Stats Row */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                <div className="flex items-center gap-2">
                  <Rating value={popularProduct.rating} size="md" />
                  <span className="text-white font-semibold">
                    {popularProduct.rating.toFixed(1)}
                  </span>
                </div>
                <div className="h-5 w-px bg-white/20" />
                <div className="flex items-center gap-1.5 text-sm text-indigo-300">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {popularProduct.availabilityStatus || "In Stock"}
                </div>
                <div className="h-5 w-px bg-white/20 hidden sm:block" />
                <div className="flex items-center gap-1.5 text-sm text-indigo-300  sm:flex">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                  </svg>
                  Free Shipping
                </div>
              </div>

              {/* Price Block */}
              <div className="flex items-end gap-4 pt-2">
                <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                  {formatPrice(discountedPrice)}
                </span>
                {popularProduct.discountPercentage > 5 && (
                  <div className="flex items-center gap-2 pb-1">
                    <span className="text-lg text-indigo-400/70 line-through">
                      {formatPrice(popularProduct.price)}
                    </span>
                    <span className="bg-linear-to-r from-red-500 to-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-lg shadow-red-500/25">
                      SAVE {Math.round(popularProduct.discountPercentage)}%
                    </span>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-4 pt-2">
                <HeroAddToCart product={popularProduct} />
                <Link
                  href={`/products/${popularProduct.id}`}
                  className="group inline-flex items-center px-6 py-3.5 bg-white/10 border border-white/20 text-white font-semibold rounded-xl hover:bg-white/20 backdrop-blur-sm transition-all duration-300"
                >
                  View Details
                  <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </div>

            {/* Right — Product Image */}
            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                {/* Glow ring behind image */}
                <div className="absolute inset-0 bg-linear-to-br from-indigo-500/30 to-purple-500/30 rounded-4xl blur-2xl scale-110" />

                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-110 lg:h-110 bg-linear-to-br from-white/15 to-white/5 border border-white/10 backdrop-blur-md rounded-4xl p-6 shadow-2xl">
                  <Image
                    src={popularProduct.thumbnail}
                    alt={popularProduct.title}
                    fill
                    sizes="(max-width: 640px) 288px, (max-width: 1024px) 320px, 440px"
                    className="object-contain p-8 drop-shadow-[0_20px_50px_rgba(99,102,241,0.3)]"
                    priority
                  />

                  {/* Discount Badge */}
                  {popularProduct.discountPercentage > 5 && (
                    <div className="absolute -top-3 -right-3 bg-linear-to-br from-red-500 to-rose-600 text-white text-sm font-bold w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-red-500/40 rotate-6">
                      -{Math.round(popularProduct.discountPercentage)}%
                    </div>
                  )}

                  {/* Category pill on image */}
                  <div className="absolute bottom-4 left-4 bg-black/40 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full capitalize">
                    {popularProduct.category}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-linear-to-t from-gray-50 to-transparent" />
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Featured Products
            </h2>
            <p className="mt-1 text-gray-500">
              Top picks curated just for you
            </p>
          </div>
          <Link
            href="/products"
            className="text-indigo-600 font-medium hover:text-indigo-700 transition-colors text-sm sm:text-base"
          >
            View All →
          </Link>
        </div>
        <ProductGrid products={productsData.products} />
      </section>

      {/* Categories */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Shop by Category
            </h2>
            <p className="mt-2 text-gray-500">
              Find exactly what you&apos;re looking for
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {categories.slice(0, 12).map((cat) => (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group flex flex-col items-center p-4 bg-gray-50 rounded-xl hover:bg-indigo-50 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-3 group-hover:bg-indigo-200 transition-colors">
                  <svg
                    className="w-6 h-6 text-indigo-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z"
                    />
                  </svg>
                </div>
                <span className="text-sm font-medium text-gray-700 text-center capitalize group-hover:text-indigo-600">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-linear-to-r from-indigo-500 to-purple-600 rounded-2xl p-8 sm:p-12 text-white text-center">
          <h2 className="text-2xl sm:text-3xl font-bold">
            Free Shipping on Orders Over ৳6,150
          </h2>
          <p className="mt-3 text-indigo-100 max-w-md mx-auto">
            Shop now and enjoy free delivery on all qualifying orders. No
            code needed.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center mt-6 px-8 py-3 bg-white text-indigo-600 font-semibold rounded-lg hover:bg-indigo-50 transition-colors"
          >
            Start Shopping
          </Link>
        </div>
      </section>
    </>
  );
}
