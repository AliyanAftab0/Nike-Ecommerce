import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
import { ProductFilters } from "@/components/product/ProductFilters";
import { ProductSort } from "@/components/product/ProductSort";
import { MobileFilterTray } from "@/components/product/MobileFilterTray";
import { ProductGrid } from "@/components/shop/ProductGrid";

interface ShopPageProps {
  searchParams: Promise<{
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sort?: string;
    q?: string;
  }>;
}

function ProductGridSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="animate-pulse">
          <div className="bg-gray-200 aspect-square w-full mb-4 rounded-md"></div>
          <div className="h-4 bg-gray-200 w-3/4 mb-2 rounded"></div>
          <div className="h-4 bg-gray-200 w-1/4 rounded"></div>
        </div>
      ))}
    </div>
  );
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  const category = params.category;
  const minPrice = params.minPrice ? Number(params.minPrice) : undefined;
  const maxPrice = params.maxPrice ? Number(params.maxPrice) : undefined;
  const sort = params.sort || "newest";
  const query = params.q;

  return (
    <div className="py-10">
      <Container>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Mobile Filter Tray */}
          <MobileFilterTray />

          {/* Sidebar Filters - Desktop Only */}
          <aside className="hidden md:block w-64 flex-shrink-0 sticky top-24 h-screen overflow-y-auto scrollbar-hide">
            <ProductFilters activeCategory={category} />
          </aside>

          {/* Product Grid */}
          <main className="flex-1">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-xl font-bold uppercase italic tracking-tighter">
                {category ? `${category} Shoes` : "All Shoes"}
              </h1>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium text-gray-500">
                  Sort By:
                </span>
                <ProductSort currentSort={sort} />
              </div>
            </div>

            <Suspense fallback={<ProductGridSkeleton />}>
              <ProductGrid
                category={category}
                minPrice={minPrice}
                maxPrice={maxPrice}
                sort={sort}
                query={query}
              />
            </Suspense>
          </main>
        </div>
      </Container>
    </div>
  );
}
