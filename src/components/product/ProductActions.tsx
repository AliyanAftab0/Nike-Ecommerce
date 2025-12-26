"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Heart, ShoppingBag } from "lucide-react";
import { useCart } from "@/store/useCart";
import { toggleWishlist, getWishlistStatus } from "@/lib/actions/wishlist";
import { toast } from "react-hot-toast";
import { cn } from "@/lib/utils";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

interface ProductActionsProps {
  product: {
    id: string;
    name: string;
    price: string;
    images: string[];
    category: string;
    sizes: { size: string; stock: number }[];
  };
}

export function ProductActions({ product }: ProductActionsProps) {
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [isFavorited, setIsFavorited] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { addItem } = useCart();
  const { data: session } = useSession();
  const router = useRouter();

  useEffect(() => {
    async function checkStatus() {
      const status = await getWishlistStatus(product.id);
      setIsFavorited(status);
    }
    checkStatus();
  }, [product.id]);

  const handleAddToBag = () => {
    if (!selectedSize) {
      toast.error("Please select a size");
      return;
    }

    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity: 1,
    });

    toast.success("Added to Bag");
  };

  const handleToggleFavorite = async () => {
    if (!session) {
      toast.error("Please login to save favorites");
      router.push("/login");
      return;
    }

    setIsLoading(true);
    try {
      const result = await toggleWishlist(product.id);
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

  return (
    <div className="space-y-8">
      {/* Size Selector */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-bold uppercase tracking-tighter">
            Select Size
          </span>
          <button className="text-sm font-medium text-gray-500 underline underline-offset-4">
            Size Guide
          </button>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {product.sizes.map((s) => (
            <Button
              key={s.size}
              variant="outline"
              onClick={() => setSelectedSize(s.size)}
              className={cn(
                "rounded-md border-gray-200 h-12 text-sm font-bold transition-all",
                selectedSize === s.size
                  ? "border-black bg-black text-white hover:text-white"
                  : "hover:border-black hover:text-black",
                s.stock === 0 &&
                  "opacity-50 cursor-not-allowed bg-gray-50 bg-repeat bg-[linear-gradient(45deg,transparent_45%,#ccc_45%,#ccc_55%,transparent_55%)]"
              )}
              disabled={s.stock === 0}
            >
              {s.size}
            </Button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <Button
          variant="nike"
          className="w-full h-16 text-lg"
          onClick={handleAddToBag}
        >
          Add to Bag
        </Button>
        <Button
          variant="outline"
          onClick={handleToggleFavorite}
          disabled={isLoading}
          className="w-full h-16 text-lg rounded-full flex items-center justify-center space-x-2"
        >
          <span className="text-black">
            {isFavorited ? "Favorited" : "Favorite"}
          </span>
          <Heart
            className={cn(
              "w-5 h-5",
              isFavorited ? "fill-black text-black" : "text-black"
            )}
          />
        </Button>
      </div>
    </div>
  );
}
