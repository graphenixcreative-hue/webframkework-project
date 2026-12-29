
import Link from "next/link";
import ProductCard from "@/components/ProductCard";
import StandardCTA from "@/components/StandardCTA";
import { products } from "@/components/products";

export default function Home() {
  const categories = [
    {
      name: "Necklaces",
      image: products[0].image,
      number: "01",
      description: "Elegant pieces for every occasion",
    },
    {
      name: "Bracelets",
      image: products[2].image,
      number: "02",
      description: "Delicate details, timeless charm",
    },
    {
      name: "Rings",
      image: products[3].image,
      number: "03",
      description: "Small treasures with meaning",
    },
    {
      name: "Personalized Gifts",
      image: products[4].image,
      number: "04",
      description: "Made special, just for someone",
    },
  ];

  return (
    <main className="bg-[#F2EEE9] text-[#211719]">

      {/* HERO SECTION */}
      <section className="grid overflow-hidden md:min-h-[650px] md:grid-cols-2">

        {/* Hero Content */}
        <div className="flex flex-col justify-center px-6 py-16 md:px-14 lg:px-20">
          <p className="text-[10px] tracking-[0.35em] text-[#A18455]">
            JEWELLERY THAT TELLS YOUR STORY
          </p>

          <h1 className="mt-6 font-serif text-5xl leading-[1.12] md:text-6xl lg:text-7xl">
            Your Style.
            <br />
            Your Story.
            <br />
            <span className="italic text-[#A18455]">
              Your Jewellery.
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#77736E] md:text-base">
            Discover thoughtfully designed jewellery and create
            personalized pieces that make every moment meaningful.
            A little elegance, made to be uniquely yours.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-[#4A0711] px-7 py-4 text-[10px] tracking-[0.2em] text-[#F7EBD5] transition duration-300 hover:bg-[#6A1721]"
            >
              SHOP COLLECTION
              <span className="ml-3">↗</span>
            </Link>

            <Link
              href="/custom-design"
              className="inline-flex items-center justify-center border border-[#B69A65] px-7 py-4 text-[10px] tracking-[0.2em] text-[#211719] transition duration-300 hover:bg-[#B69A65] hover:text-white"
            >
              DESIGN YOUR OWN
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-3">
            <div className="h-px w-10 bg-[#B69A65]" />
            <p className="text-[9px] tracking-[0.25em] text-[#A18455]">
              THE BEAUTY OF BEING UNIQUE
            </p>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative min-h-[400px] overflow-hidden md:min-h-[650px]">
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=85"
            alt="Elegant handcrafted jewellery"
            className="absolute inset-0 h-full w-full object-cover transition duration-700 hover:scale-105"
          />

          <div className="absolute bottom-6 left-6 right-6 border border-white/50 bg-[#F2EEE9]/90 p-5 backdrop-blur-sm md:bottom-10 md:left-10 md:right-10">
            <p className="text-[9px] tracking-[0.3em] text-[#A18455]">
              A TOUCH OF ELEGANCE
            </p>

            <p className="mt-2 font-serif text-2xl text-[#211719]">
              Crafted with meaning.
            </p>
          </div>
        </div>
      </section>

      {/* BRAND BENEFITS STRIP */}
      <section className="border-y border-[#B69A65]/25 bg-[#FAF9F6] px-5 py-7">
        <div className="mx-auto grid max-w-6xl gap-6 text-center sm:grid-cols-3">

          <div>
            <p className="font-serif text-lg text-[#211719]">
              Thoughtfully Designed
            </p>
            <p className="mt-2 text-[10px] tracking-wide text-[#77736E]">
              Details that make every piece special
            </p>
          </div>

          <div className="border-[#B69A65]/30 sm:border-x">
            <p className="font-serif text-lg text-[#211719]">
              Personalized for You
            </p>
            <p className="mt-2 text-[10px] tracking-wide text-[#77736E]">
              Jewellery inspired by your own story
            </p>
          </div>

          <div>
            <p className="font-serif text-lg text-[#211719]">
              Made to Be Meaningful
            </p>
            <p className="mt-2 text-[10px] tracking-wide text-[#77736E]">
              Little treasures, lasting memories
            </p>
          </div>

        </div>
      </section>

      {/* CATEGORIES SECTION */}
      <section className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="text-[10px] tracking-[0.35em] text-[#A18455]">
              DISCOVER
            </p>

            <h2 className="mt-4 font-serif text-4xl md:text-5xl">
              Explore Our Categories
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#77736E]">
              Find the perfect piece to express your style,
              celebrate a moment, or make someone feel special.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                href="/shop"
                className="group"
              >
                <div className="relative h-[300px] overflow-hidden bg-[#e5ded4] md:h-[350px]">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-70 transition duration-300 group-hover:opacity-90" />

                  <span className="absolute left-4 top-4 text-xs tracking-[0.2em] text-white">
                    {category.number}
                  </span>

                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <h3 className="font-serif text-2xl">
                      {category.name}
                    </h3>

                    <p className="mt-2 text-[10px] tracking-wide text-white/80">
                      {category.description}
                    </p>

                    <div className="mt-4 flex items-center justify-between border-t border-white/40 pt-3">
                      <span className="text-[9px] tracking-[0.2em]">
                        EXPLORE
                      </span>

                      <span className="transition duration-300 group-hover:translate-x-2">
                        →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

        </div>
      </section>

      {/* FEATURED JEWELLERY */}
      <section className="bg-[#FAF9F6] px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-7xl">

          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="text-[10px] tracking-[0.35em] text-[#A18455]">
                CURATED FOR YOU
              </p>

              <h2 className="mt-4 font-serif text-4xl md:text-5xl">
                Featured Jewellery
              </h2>

              <p className="mt-4 max-w-lg text-sm leading-7 text-[#77736E]">
                Discover our favourite pieces, thoughtfully selected
                to bring a little beauty into your everyday moments.
              </p>
            </div>

            <Link
              href="/shop"
              className="border-b border-[#B69A65] pb-2 text-[10px] tracking-[0.2em] text-[#211719] transition hover:text-[#A18455]"
            >
              VIEW ALL PRODUCTS →
            </Link>
          </div>

          <div className="product-grid mt-10">
            {products.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>

        </div>
      </section>

      {/* CUSTOM DESIGN CTA */}
      <StandardCTA />

    </main>
  );
}
