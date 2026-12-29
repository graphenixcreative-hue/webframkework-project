
import Image from "next/image";
import Link from "next/link";

const whatsappNumber = "923001234567";

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  "Hello Naqsh-e-Hunar! I would like to know more about your jewellery."
)}`;

function SocialIcon({
  type,
}: {
  type: "instagram" | "tiktok" | "pinterest";
}) {
  if (type === "instagram") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="0.8"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (type === "tiktok") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.27V2h-3.45v13.67a2.9 2.9 0 1 1-2.9-2.9c.32 0 .63.05.92.15v-3.5a6.34 6.34 0 1 0 5.43 6.28V8.65a8.18 8.18 0 0 0 4.77 1.53V6.69Z" />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 0C5.37 0 0 5.37 0 12c0 4.92 2.96 9.15 7.2 11.02-.03-.84-.01-1.85.21-2.77l1.55-6.57s-.39-.78-.39-1.94c0-1.82 1.06-3.18 2.38-3.18 1.12 0 1.66.84 1.66 1.84 0 1.12-.71 2.8-1.08 4.36-.31 1.3.65 2.36 1.93 2.36 2.32 0 4.11-2.45 4.11-5.99 0-3.13-2.25-5.32-5.47-5.32-3.73 0-5.92 2.8-5.92 5.69 0 1.13.43 2.34.97 3 .11.13.12.25.09.39l-.36 1.45c-.06.23-.19.28-.43.17-1.62-.75-2.63-3.1-2.63-4.99 0-4.06 2.95-7.79 8.5-7.79 4.46 0 7.93 3.18 7.93 7.43 0 4.43-2.79 8-6.66 8-1.3 0-2.53-.68-2.95-1.48l-.8 3.05c-.29 1.12-1.07 2.52-1.59 3.37A12 12 0 1 0 12 0Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#4A0711] text-[#F7EBD5]">
      {/* Main Footer */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:gap-8 md:px-8 md:py-16">

        {/* Brand */}
        <div>
          <Link href="/" className="inline-flex">
            <Image
              src="/naqsh-e-hunar-logo.jpeg"
              alt="Naqsh-e-Hunar logo"
              width={180}
              height={180}
              className="h-24 w-24 object-contain"
            />
          </Link>

          <p className="mt-4 font-serif text-lg tracking-[0.12em]">
            NAQSH-E-HUNAR
          </p>

          <p className="mt-3 max-w-xs text-[11px] leading-6 text-[#e8d8c2]">
            THE BEAUTY OF BEING UNIQUE.
            Thoughtfully crafted jewellery made to tell your story.
          </p>

          {/* Social Links */}
          <div className="mt-6 flex items-center gap-4">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B69A65]/50 text-[#F7EBD5] transition duration-300 hover:bg-[#B69A65] hover:text-[#4A0711]"
            >
              <SocialIcon type="instagram" />
            </a>

            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B69A65]/50 text-[#F7EBD5] transition duration-300 hover:bg-[#B69A65] hover:text-[#4A0711]"
            >
              <SocialIcon type="tiktok" />
            </a>

            <a
              href="https://www.pinterest.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pinterest"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B69A65]/50 text-[#F7EBD5] transition duration-300 hover:bg-[#B69A65] hover:text-[#4A0711]"
            >
              <SocialIcon type="pinterest" />
            </a>
          </div>
        </div>

        {/* Explore */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#B69A65]">
            EXPLORE
          </p>

          <div className="mt-5 flex flex-col gap-4 text-xs">
            <Link href="/" className="transition hover:text-[#B69A65]">
              Home
            </Link>

            <Link href="/shop" className="transition hover:text-[#B69A65]">
              Shop Jewellery
            </Link>

            <Link href="/collections" className="transition hover:text-[#B69A65]">
              Collections
            </Link>

            <Link href="/about" className="transition hover:text-[#B69A65]">
              Our Story
            </Link>

            <Link href="/custom-design" className="transition hover:text-[#B69A65]">
              Customize Jewellery
            </Link>
          </div>
        </div>

        {/* Customer Care */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#B69A65]">
            CUSTOMER CARE
          </p>

          <div className="mt-5 flex flex-col gap-4 text-xs">
            <Link href="/contact" className="transition hover:text-[#B69A65]">
              Contact Us
            </Link>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-[#B69A65]"
            >
              WhatsApp Support
            </a>

            <Link href="/faq" className="transition hover:text-[#B69A65]">
              FAQs
            </Link>

            <Link
              href="/shipping-returns"
              className="transition hover:text-[#B69A65]"
            >
              Shipping & Returns
            </Link>
          </div>
        </div>

        {/* Our Promise */}
        <div>
          <p className="text-[10px] tracking-[0.25em] text-[#B69A65]">
            OUR PROMISE
          </p>

          <h3 className="mt-5 font-serif text-2xl leading-relaxed text-[#F7EBD5]">
            A Little Luxury.
            <br />
            A Lasting Memory.
          </h3>

          <p className="mt-4 text-[11px] leading-6 text-[#e8d8c2]">
            Every piece is created with care, creativity,
            and a touch of elegance.
          </p>

          <div className="mt-5 h-px w-16 bg-[#B69A65]" />
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-[#B69A65]/30 px-5 py-5">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center md:flex-row md:text-left">
          <p className="text-[9px] tracking-[0.15em] text-[#e8d8c2]">
            © {new Date().getFullYear()} NAQSH-E-HUNAR. ALL RIGHTS RESERVED.
          </p>

          <p className="font-serif text-xs tracking-[0.2em] text-[#B69A65]">
            THE BEAUTY OF BEING UNIQUE
          </p>
        </div>
      </div>
    </footer>
  );
}
