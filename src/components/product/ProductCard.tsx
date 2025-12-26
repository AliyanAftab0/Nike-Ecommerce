"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, Heart } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatPrice, cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { toggleWishlist, getWishlistStatus } from "@/lib/actions/wishlist";
import { toast } from "react-hot-toast";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

interface ProductCardProps {
  id: string;
  name: string;
  price: string | number;
  category: string;
  image: string;
  status?: string;
  className?: string;
}

export function ProductCard({
  id,
  name,
  price,
  category,
  image,
  status,
  className,
}: ProductCardProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function checkStatus() {
      const status = await getWishlistStatus(id);
      setIsFavorited(status);
    }
    if (session) checkStatus();
  }, [id, session]);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!session) {
      toast.error("Please login to save favorites");
      router.push("/login");
      return;
    }

    setIsLoading(true);
    try {
      const result = await toggleWishlist(id);
      setIsFavorited(result.favorited);
      toast.success(
        result.favorited ? "Added to Favorites" : "Removed from Favorites"
      );
    } catch (error: any) {
      toast.error(error.message || "Failed to update favorites");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    router.push(`/shop/${id}`);
    toast.success("Select a size to add to bag");
  };

  const [imgSrc, setImgSrc] = useState(image);

  useEffect(() => {
    setImgSrc(image);
  }, [image]);

  return (
    <div
      className={cn(
        "group relative flex flex-col bg-white transition-all duration-500",
        className
      )}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-[#F6F6F6] transition-all duration-700 ease-out">
        {status === "active" && (
          <div className="absolute top-4 left-4 z-10">
            <span className="bg-white px-2 py-1 text-[10px] font-black uppercase tracking-widest text-[#E01A22] border border-gray-100">
              Just In
            </span>
          </div>
        )}

        <Link href={`/shop/${id}`}>
          <div className="w-full h-full relative overflow-hidden">
            <Image
              src={imgSrc}
              alt={name}
              fill
              className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110"
              sizes="(max-w-7xl) 33vw, 50vw"
              onError={() =>
                setImgSrc("/hero_nike_lifestyle_1766695170438.png")
              }
            />
          </div>
        </Link>

        {/* Wishlist Button - subtle, always visible but pops on hover */}
        <button
          onClick={handleToggleFavorite}
          disabled={isLoading}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-white cursor-pointer opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-gray-50 shadow-sm"
        >
          <Heart
            className={cn(
              "w-5 h-5 transition-colors",
              isFavorited ? "fill-[#E01A22] text-[#E01A22]" : "text-black"
            )}
          />
        </button>

        {/* Add to Bag Shortcut - Slide up from bottom on hover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out bg-white/90 backdrop-blur-sm">
          <Button
            onClick={handleAddToCart}
            variant="default"
            className="w-full bg-black text-white h-10 text-xs font-bold uppercase tracking-widest rounded-none"
          >
            Quick Shop
          </Button>
        </div>
      </div>

      {/* Product Details */}
      <div className="flex flex-col pt-4 space-y-1">
        <div className="flex justify-between items-start gap-4">
          <Link href={`/shop/${id}`} className="flex-1">
            <h3 className="font-bold text-sm md:text-base tracking-tighter uppercase italic leading-tight hover:underline underline-offset-4">
              {name}
            </h3>
          </Link>
          <p className="font-black text-sm md:text-base tracking-tighter italic">
            {formatPrice(price)}
          </p>
        </div>
        <p className="text-xs md:text-sm font-medium text-gray-400 capitalize">
          {category}
        </p>
        <p className="text-[10px] font-bold text-gray-300 uppercase tracking-widest pt-1">
          1 Color
        </p>
      </div>
    </div>
  );
}
