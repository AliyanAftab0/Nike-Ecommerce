"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchOverlay({ isOpen, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Focus input after a short delay to allow animation to start
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query)}`);
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 overflow-y-auto overflow-x-hidden md:inset-0 h-[calc(100%-1rem)] max-h-full"
          />

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-1/4 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 z-50"
          >
            <div className="relative bg-white rounded-3xl shadow-2xl p-6">
              <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
                aria-label="Close search"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>

              <form onSubmit={handleSearch} className="flex flex-col gap-6">
                <div className="relative group">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-6 w-6 text-gray-400 group-focus-within:text-black transition-colors duration-300" />
                  </div>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="block w-full pl-12 pr-12 py-4 bg-gray-50 border-none rounded-2xl text-xl font-bold placeholder-gray-400 focus:bg-gray-100 focus:ring-0 transition-all duration-300"
                    placeholder="Search Products..."
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      <div className="bg-gray-200 rounded-full p-1 hover:bg-gray-300 transition-colors">
                        <X className="h-4 w-4 text-gray-500" />
                      </div>
                    </button>
                  )}
                </div>

                <div className="flex justify-end">
                  <Button
                    type="submit"
                    variant="nike"
                    disabled={!query.trim()}
                    className="rounded-full px-8"
                  >
                    Search
                  </Button>
                </div>
              </form>

              <div className="mt-8">
                <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">
                  Popular Searches
                </h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Air Force 1",
                    "Jordan",
                    "Running",
                    "Pegasus",
                    "Metcon",
                  ].map((term) => (
                    <button
                      key={term}
                      onClick={() => {
                        router.push(`/shop?q=${term}`);
                        onClose();
                      }}
                      className="px-4 py-2 bg-gray-100 rounded-full text-sm font-bold hover:bg-black hover:text-white transition-all"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
