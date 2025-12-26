"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { ProductFilters } from "./ProductFilters";
import { ProductSort } from "./ProductSort";

export function MobileFilterTray() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentSort = searchParams.get("sort") || "newest";

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("sort", e.target.value);
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <>
      <div className="md:hidden sticky top-14 z-40 bg-white border-b border-gray-100 py-3">
        <div className="flex items-center justify-between px-6">
          {/* Main Filter Button */}
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="flex items-center space-x-2 px-6 py-2.5 bg-white border border-gray-200 rounded-full hover:border-black transition-colors"
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-wide">
              Filters
            </span>
          </button>

          {/* Premium Sort Select */}
          <div className="relative">
            <ProductSort currentSort={currentSort} />
          </div>
        </div>
      </div>

      {/* Filter Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-[60] rounded-t-3xl p-6 h-[80vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6 sticky top-0 bg-white z-10 py-2 border-b border-gray-100">
                <h2 className="text-xl font-black uppercase italic tracking-tighter">
                  Filters
                </h2>
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-gray-100"
                  onClick={() => setIsDrawerOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              <div className="pb-20">
                <ProductFilters
                  activeCategory={searchParams.get("category") || "all"}
                />
              </div>

              <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-gray-100 z-20">
                <Button
                  onClick={() => setIsDrawerOpen(false)}
                  className="w-full bg-black text-white h-12 rounded-full font-bold uppercase tracking-widest"
                >
                  View Results
                </Button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
