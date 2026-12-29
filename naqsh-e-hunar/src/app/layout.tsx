import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartProvider";
import { WishlistProvider } from "@/components/WishlistProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SocialButtons from "@/components/SocialButtons";
import FloatingCart from "@/components/FloatingCart";

export const metadata: Metadata = { title: "Naqsh-e-Hunar | Jewellery That Tells Your Story", description: "Handcrafted and personalized jewellery by Naqsh-e-Hunar." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><CartProvider><WishlistProvider><Header />{children}<Footer /><SocialButtons /><FloatingCart /></WishlistProvider></CartProvider></body></html>;
}
