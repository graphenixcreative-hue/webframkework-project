
"use client";

import Link from "next/link";
import { useCart } from "./CartProvider";

export default function FloatingCart() {
  const { cartCount } = useCart();

  if (cartCount < 1) return null;

  return (
    <Link
      href="/cart"
      aria-label={`Open shopping bag with ${cartCount} items`}
      title="Shopping Bag"
      className="fixed bottom-6 left-5 right-auto z-[90] flex h-14 w-14 items-center justify-center rounded-full border border-[#B69A65]/60 bg-[#4A0711] text-[#F7EBD5] shadow-lg transition hover:-translate-y-1 hover:bg-[#A18455] md:bottom-8 md:left-8"
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M5.5 8h13l1 13h-15l1-13Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </svg>

      <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#A18455] px-1 text-[10px] font-medium text-white">
        {cartCount}
      </span>
    </Link>
  );
}
