"use client";

import Link from "next/link";
import { generatePagination } from "@/lib/utils";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  basePath: string;
  searchParams?: Record<string, string>;
}

export default function Pagination({
  currentPage,
  totalPages,
  basePath,
  searchParams = {},
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const pages = generatePagination(currentPage, totalPages);

  function buildHref(page: number) {
    const params = new URLSearchParams({ ...searchParams, page: String(page) });
    return `${basePath}?${params.toString()}`;
  }

  return (
    <nav
      className="flex items-center justify-center gap-1 mt-10"
      aria-label="Pagination"
    >
      <Link
        href={buildHref(currentPage - 1)}
        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
          ${
            currentPage === 1
              ? "pointer-events-none text-gray-300"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        aria-disabled={currentPage === 1}
      >
        ← Prev
      </Link>

      {pages.map((page, i) =>
        page === "..." ? (
          <span key={`ellipsis-${i}`} className="px-3 py-2 text-gray-400">
            ...
          </span>
        ) : (
          <Link
            key={page}
            href={buildHref(page)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
              ${
                page === currentPage
                  ? "bg-indigo-600 text-white"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            {page}
          </Link>
        )
      )}

      <Link
        href={buildHref(currentPage + 1)}
        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors
          ${
            currentPage === totalPages
              ? "pointer-events-none text-gray-300"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        aria-disabled={currentPage === totalPages}
      >
        Next →
      </Link>
    </nav>
  );
}
