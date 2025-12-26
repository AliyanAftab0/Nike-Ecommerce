import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { ProductCard } from "@/components/product/ProductCard";
import { HeroSlider } from "@/components/home/HeroSlider";

export default async function Home() {
  const allProducts = await db
    .select()
    .from(products)
    .where(eq(products.status, "active"))
    .limit(8);

  const bestSellers = allProducts.slice(0, 4);
  const newArrivals = allProducts.slice(4, 8);

  return (
    <div className="flex flex-col w-full pb-20">
      {/* Hero Section */}
      <HeroSlider />

      {/* Best Sellers */}
      <section className="py-12">
        <Container>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold uppercase italic tracking-tighter">
              Best Sellers
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.images[0] as string}
                status={product.status || "active"}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* New Arrivals */}
      <section className="py-12 bg-zinc-50">
        <Container>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold uppercase italic tracking-tighter">
              New Arrivals
            </h2>
            <Link
              href="/shop"
              className="text-sm font-bold underline underline-offset-4 uppercase"
            >
              Shop All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                category={product.category}
                image={product.images[0] as string}
                status={product.status || "active"}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* Featured Collections */}
      <section className="py-12">
        <Container>
          <div className="flex justify-between items-end mb-8">
            <h2 className="text-2xl font-bold uppercase italic tracking-tighter">
              Featured
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="relative aspect-[4/5] md:aspect-video bg-gray-100 rounded-sm overflow-hidden group cursor-pointer">
              <Image
                src="https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=1925&auto=format&fit=crop"
                alt="Lifestyle Collection"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute bottom-10 left-10 text-white z-10">
                <span className="text-xs font-bold uppercase tracking-widest mb-2 block">
                  Nike Lifestyle
                </span>
                <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
                  Fresh <br /> Perspectives
                </h3>
                <Link href="/shop?category=Lifestyle">
                  <Button
                    variant="secondary"
                    className="rounded-full bg-white text-black hover:bg-gray-200"
                  >
                    Shop
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative aspect-[4/5] md:aspect-video bg-gray-100 rounded-sm overflow-hidden group cursor-pointer">
              <Image
                src="/hero_shoe_lifestyle_1766695698889.png"
                alt="Running Collection"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-300" />
              <div className="absolute bottom-10 left-10 text-white z-10">
                <span className="text-xs font-bold uppercase tracking-widest mb-2 block">
                  Nike Running
                </span>
                <h3 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
                  Run Your <br /> Way
                </h3>
                <Link href="/shop?category=Running">
                  <Button
                    variant="secondary"
                    className="rounded-full bg-white text-black hover:bg-gray-200"
                  >
                    Shop
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Member Benefits */}
      <section className="py-20 bg-gray-50 text-black border-t border-gray-100">
        <Container>
          <div className="max-w-3xl">
            <span className="text-gray-500 font-bold uppercase tracking-widest text-sm mb-4 block">
              Nike Membership
            </span>
            <h2 className="text-5xl md:text-7xl font-black uppercase italic tracking-tighter mb-8 leading-[0.9]">
              Become a <br /> Member
            </h2>
            <p className="text-lg text-gray-500 mb-8 max-w-xl">
              Get first access to the best Nike products, inspiration, and
              community. Because everything is better as a Member.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/signup">
                <Button className="bg-black text-white hover:bg-gray-800">
                  Join Us
                </Button>
              </Link>
              <Link href="/login">
                <Button
                  variant="outline"
                  className="border-black text-black hover:text-black hover:bg-black/5"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
