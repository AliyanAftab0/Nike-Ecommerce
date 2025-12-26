import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { wishlists, products } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Heart, ShoppingCart, Trash2 } from "lucide-react";
import Link from "next/link";

export default async function DashboardWishlistPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const userWishlist = await db.query.wishlists.findMany({
    where: eq(wishlists.userId, session.user.id),
    with: {
      product: true,
    },
    orderBy: [desc(wishlists.createdAt)],
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          Your Wishlist
        </h1>
        <p className="text-gray-500">Items you've saved for later.</p>
      </div>

      {userWishlist.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {userWishlist.map(({ product }) => (
            <div
              key={product.id}
              className="group border border-gray-100 rounded-sm overflow-hidden bg-white hover:shadow-lg transition-all"
            >
              <Link
                href={`/shop/${product.id}`}
                className="block aspect-square relative overflow-hidden bg-gray-100"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </Link>
              <div className="p-4 space-y-3">
                <div>
                  <h3 className="font-bold uppercase tracking-tight truncate">
                    {product.name}
                  </h3>
                  <p className="text-xs text-gray-500 font-medium">
                    {product.category}
                  </p>
                </div>
                <p className="font-black italic tracking-tighter">
                  {formatPrice(product.price)}
                </p>
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 bg-black text-white py-2 text-[10px] font-black uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center justify-center space-x-2">
                    <ShoppingCart className="w-3 h-3" />
                    <span>Add to Cart</span>
                  </button>
                  <button className="p-2 border border-gray-100 hover:border-red-200 hover:text-red-500 transition-all rounded-sm">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center bg-zinc-50 rounded-sm border border-dashed border-gray-200 flex flex-col items-center justify-center space-y-4">
          <div className="bg-white p-6 rounded-full shadow-sm">
            <Heart className="w-12 h-12 text-gray-200" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold uppercase tracking-tight">
              Your wishlist is empty
            </h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              Save items you love to find them again here.
            </p>
          </div>
          <Link href="/shop">
            <button className="mt-4 px-8 py-3 bg-black text-white text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors">
              Find Gear
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
