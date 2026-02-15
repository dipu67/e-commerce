"use client";

import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

interface HeroAddToCartProps {
  product: Product;
}

export default function HeroAddToCart({ product }: HeroAddToCartProps) {
  const { addItem } = useCart();

  return (
    <button
      onClick={() => addItem(product)}
      className="group inline-flex items-center px-7 py-3.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold rounded-xl hover:from-indigo-400 hover:to-purple-400 transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 cursor-pointer"
    >
      <svg
        className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z"
        />
      </svg>
      Add to Cart
    </button>
  );
}
