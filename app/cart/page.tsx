"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { formatPrice } from "@/lib/utils";
import Button from "@/components/ui/Button";

export default function CartPage() {
  const { items, removeItem, updateQuantity, clearCart, totalPrice } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <svg
          className="mx-auto h-20 w-20 text-gray-300"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
          />
        </svg>
        <h1 className="mt-6 text-2xl font-bold text-gray-900">
          Your Cart is Empty
        </h1>
        <p className="mt-2 text-gray-500">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center mt-6 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Shopping Cart ({items.length} item{items.length > 1 ? "s" : ""})
        </h1>
        <Button variant="outline" size="sm" onClick={clearCart} className="cursor-pointer">
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <div
              key={item.product.id}
              className="flex gap-4 bg-white p-4 sm:p-6 rounded-xl border border-gray-100 shadow-sm"
            >
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 shrink-0 bg-gray-50 rounded-lg overflow-hidden">
                <Image
                  src={item.product.thumbnail}
                  alt={item.product.title}
                  fill
                  sizes="(max-width: 640px) 96px, 128px"
                  className="object-contain p-2"
                />
              </div>
              <div className="flex-1 min-w-0">
                <Link
                  href={`/products/${item.product.id}`}
                  className="font-semibold text-gray-900 hover:text-indigo-600 transition-colors line-clamp-2"
                >
                  {item.product.title}
                </Link>
                <p className="text-sm text-gray-500 mt-1 capitalize">
                  {item.product.category}
                </p>
                <p className="text-lg font-bold text-indigo-600 mt-2">
                  {formatPrice(item.product.price)}
                </p>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-gray-200 rounded-lg">
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="px-3 py-1.5 cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      −
                    </button>
                    <span className="px-4 py-1.5 text-sm font-medium border-x border-gray-200 min-w-10 text-center">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="px-3 py-1.5 cursor-pointer text-gray-500 hover:text-gray-700 transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-900">
                      {formatPrice(item.product.price * item.quantity)}
                    </span>
                    <button
                      onClick={() => removeItem(item.product.id)}
                      className="text-red-400 cursor-pointer hover:text-red-600 transition-colors"
                      aria-label={`Remove ${item.product.title}`}
                    >
                      <svg
                        className="w-5 h-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm sticky top-24">
            <h2 className="text-lg font-bold text-gray-900 mb-4">
              Order Summary
            </h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>
                  Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)
                </span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping</span>
                <span className={totalPrice >= 50 ? "text-green-600 font-medium" : ""}>
                  {totalPrice >= 50 ? "Free" : formatPrice(9.99)}
                </span>
              </div>
              <div className="border-t border-gray-100 pt-3 flex justify-between">
                <span className="text-base font-bold text-gray-900">
                  Total
                </span>
                <span className="text-base font-bold text-gray-900">
                  {formatPrice(totalPrice + (totalPrice >= 50 ? 0 : 9.99))}
                </span>
              </div>
            </div>
            {totalPrice < 50 && (
              <p className="text-xs text-indigo-600 mt-3">
                Add {formatPrice(50 - totalPrice)} more for free shipping!
              </p>
            )}
            <button className="mt-6 cursor-pointer w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition-colors">
              Proceed to Checkout
            </button>
            <Link
              href="/products"
              className="block text-center mt-3 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
