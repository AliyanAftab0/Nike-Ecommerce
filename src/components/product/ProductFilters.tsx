"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

const categories = [
  "all",
  "Lifestyle",
  "Running",
  "Training",
  "Basketball",
  "Jordan",
];

interface ProductFiltersProps {
  activeCategory?: string;
}

export function ProductFilters({
  activeCategory = "all",
}: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleCategoryChange = (category: string) => {
    const params = new URLSearchParams(searchParams.toString());
    if (category === "all") {
      params.delete("category");
    } else {
      params.set("category", category);
    }
    router.push(`/shop?${params.toString()}`);
  };

  const handlePriceChange = (min?: number, max?: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (min !== undefined) params.set("minPrice", min.toString());
    else params.delete("minPrice");

    if (max !== undefined) params.set("maxPrice", max.toString());
    else params.delete("maxPrice");

    router.push(`/shop?${params.toString()}`);
  };

  const activeMin = searchParams.get("minPrice");
  const activeMax = searchParams.get("maxPrice");

  return (
    <div className="space-y-8">
      <div>
        <h3 className="font-bold uppercase tracking-tighter mb-4 text-xs tracking-[0.2em]">
          Category
        </h3>
        <div className="flex flex-col space-y-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={cn(
                "text-sm text-left hover:text-black transition-colors uppercase font-bold tracking-tight",
                activeCategory === cat || (cat === "all" && !activeCategory)
                  ? "text-black"
                  : "text-gray-400"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-bold uppercase tracking-tighter mb-4 text-xs tracking-[0.2em]">
          Price
        </h3>
        <div className="flex flex-col space-y-3">
          <button
            onClick={() => handlePriceChange(undefined, 50)}
            className={cn(
              "text-sm text-left hover:text-black transition-colors uppercase font-bold tracking-tight",
              activeMax === "50" ? "text-black" : "text-gray-400"
            )}
          >
            Under $50
          </button>
          <button
            onClick={() => handlePriceChange(50, 100)}
            className={cn(
              "text-sm text-left hover:text-black transition-colors uppercase font-bold tracking-tight",
              activeMin === "50" && activeMax === "100"
                ? "text-black"
                : "text-gray-400"
            )}
          >
            $50 - $100
          </button>
          <button
            onClick={() => handlePriceChange(100, 150)}
            className={cn(
              "text-sm text-left hover:text-black transition-colors uppercase font-bold tracking-tight",
              activeMin === "100" && activeMax === "150"
                ? "text-black"
                : "text-gray-400"
            )}
          >
            $100 - $150
          </button>
          <button
            onClick={() => handlePriceChange(150, undefined)}
            className={cn(
              "text-sm text-left hover:text-black transition-colors uppercase font-bold tracking-tight",
              activeMin === "150" ? "text-black" : "text-gray-400"
            )}
          >
            Over $150
          </button>
        </div>
      </div>

      <div>
        <h3 className="font-bold uppercase tracking-tighter mb-4">Size</h3>
        <div className="grid grid-cols-3 gap-2">
          {["7", "8", "9", "10", "11", "12"].map((size) => (
            <button
              key={size}
              className="border-2 border-gray-100 rounded-sm py-2 text-xs font-bold hover:border-black transition-all"
            >
              {size}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
