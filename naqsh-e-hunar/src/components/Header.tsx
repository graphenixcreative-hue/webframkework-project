
"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useCart } from "./CartProvider";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Collections", href: "/collections" },
  { label: "Customize", href: "/custom-design" },
  { label: "About Us", href: "/about" },
];

function Icon({
  type,
}: {
  type: "search" | "heart" | "bag" | "menu" | "close";
}) {
  const common = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  return (
    <svg {...common}>
      {type === "search" ? (
        <>
          <circle cx="10.8" cy="10.8" r="6.8" />
          <path d="m16 16 4.2 4.2" />
        </>
      ) : type === "heart" ? (
        <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />
      ) : type === "bag" ? (
        <>
          <path d="M5.5 8h13l1 13h-15l1-13Z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </>
      ) : type === "close" ? (
        <path d="m6 6 12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

export default function Header() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  const active = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-[100] w-full bg-[#faf9f6]">

      {/* Announcement Bar */}
      <div className="bg-[#4A0711] px-3 py-2.5 text-center text-[10px] tracking-[0.22em] text-[#F7EBD5] md:py-3 md:text-xs">
        DISCOVER THE ART OF PERSONALIZED JEWELLERY
      </div>

      {/* Main Navbar */}
      <div className="border-b border-[#e5ded4] bg-[#faf9f6]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8 md:py-4">

          {/* Logo */}
          <Link
            href="/"
            aria-label="Naqsh-e-Hunar home"
            className="group flex shrink-0 items-center"
          >
            <Image
              src="/naqsh-e-hunar-logo.jpeg"
              alt="Naqsh-e-Hunar logo"
              width={200}
              height={200}
              priority
              className="h-14 w-14 object-contain transition duration-300 group-hover:scale-[1.03] md:h-[72px] md:w-[72px]"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-5 lg:flex xl:gap-7">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active(item.href) ? "page" : undefined}
                className={`group relative py-2 text-[11px] tracking-[0.13em] transition-colors duration-300 xl:text-xs ${
                  active(item.href)
                    ? "text-[#A18455]"
                    : "text-[#4A0711] hover:text-[#A18455]"
                }`}
              >
                {item.label.toUpperCase()}

                <span
                  className={`absolute bottom-0 left-0 h-px bg-[#A18455] transition-all duration-300 ${
                    active(item.href)
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            {/* Sign Up Button */}
            <Link
              href="/signup"
              className={`border px-5 py-2.5 text-[10px] tracking-[0.16em] transition duration-300 ${
                active("/signup")
                  ? "border-[#4A0711] bg-[#4A0711] text-[#F7EBD5]"
                  : "border-[#A18455] text-[#4A0711] hover:bg-[#4A0711] hover:text-[#F7EBD5]"
              }`}
            >
              SIGN UP
            </Link>
          </div>

          {/* Desktop Icons */}
          <div className="hidden items-center gap-5 md:flex">

            <Link
              href="/shop"
              title="Search jewellery"
              aria-label="Search jewellery"
              className="text-[#4A0711] transition duration-300 hover:-translate-y-0.5 hover:text-[#A18455]"
            >
              <Icon type="search" />
            </Link>

            <Link
              href="/wishlist"
              title="Wishlist"
              aria-label="Wishlist"
              className="text-[#4A0711] transition duration-300 hover:-translate-y-0.5 hover:text-[#A18455]"
            >
              <Icon type="heart" />
            </Link>

            <Link
              href="/cart"
              title="Shopping bag"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative text-[#4A0711] transition duration-300 hover:-translate-y-0.5 hover:text-[#A18455]"
            >
              <Icon type="bag" />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4A0711] px-1 text-[9px] text-white">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile Icons */}
          <div className="flex items-center gap-3 md:hidden">

            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="text-[#4A0711] transition hover:text-[#A18455]"
            >
              <Icon type="heart" />
            </Link>

            <Link
              href="/cart"
              aria-label={`Shopping bag, ${cartCount} items`}
              className="relative text-[#4A0711] transition hover:text-[#A18455]"
            >
              <Icon type="bag" />

              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#4A0711] px-1 text-[9px] text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-label="Toggle menu"
              className="ml-1 text-[#4A0711] transition hover:text-[#A18455]"
            >
              <Icon type={menuOpen ? "close" : "menu"} />
            </button>
          </div>
        </nav>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="border-t border-[#e5ded4] bg-[#faf9f6] px-5 py-5 md:hidden">

            <Link
              href="/shop"
              onClick={() => setMenuOpen(false)}
              className="mb-2 flex items-center gap-3 border-b border-[#e5ded4] pb-4 text-xs tracking-[0.15em] text-[#A18455]"
            >
              <Icon type="search" />
              SEARCH JEWELLERY
            </Link>

            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={active(item.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-[#e5ded4] py-4 text-xs tracking-[0.15em] transition ${
                  active(item.href)
                    ? "text-[#A18455]"
                    : "text-[#4A0711] hover:text-[#A18455]"
                }`}
              >
                <span>{item.label.toUpperCase()}</span>
                <span className="text-[#A18455]">→</span>
              </Link>
            ))}

            {/* Mobile Sign Up */}
            <Link
              href="/signup"
              onClick={() => setMenuOpen(false)}
              className="mt-5 block border border-[#A18455] bg-[#4A0711] px-5 py-3.5 text-center text-xs tracking-[0.2em] text-[#F7EBD5] transition hover:bg-[#651421]"
            >
              SIGN UP
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between py-4 text-xs tracking-[0.15em] text-[#4A0711] transition hover:text-[#A18455]"
            >
              WISHLIST
              <Icon type="heart" />
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
