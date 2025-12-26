import { db } from "@/lib/db";
import { products } from "@/lib/schema";
import { desc, sql } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Button } from "@/components/ui/Button";
import { Trash2, Plus, Search, Edit2, MoreHorizontal } from "lucide-react";
import { DeleteProductButton } from "./DeleteProductButton";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function AdminProductsPage() {
  const allProducts = await db
    .select()
    .from(products)
    .orderBy(desc(products.createdAt));

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-1">
            Products
          </h1>
          <p className="text-gray-500 font-medium">
            Manage your store's inventory and product details.
          </p>
        </div>
        <Link href="/admin/products/new">
          <Button variant="nike" className="flex items-center space-x-2">
            <Plus className="w-4 h-4" />
            <span>Add Product</span>
          </Button>
        </Link>
      </div>

      <div className="bg-white rounded-sm shadow-sm border border-zinc-100 overflow-hidden">
        <div className="p-4 border-b border-zinc-50 flex items-center justify-between bg-zinc-50/50">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-zinc-200 rounded-md text-sm focus:ring-1 focus:ring-black outline-none transition-all"
            />
          </div>
          <div className="flex items-center space-x-2">
            <select className="text-sm border border-zinc-200 rounded-md px-3 py-2 bg-white outline-none">
              <option>All Categories</option>
              <option>Lifestyle</option>
              <option>Running</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 text-xs font-bold uppercase tracking-tighter text-gray-500 border-b border-zinc-100">
                <th className="px-6 py-4">Product</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Inventory</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {allProducts.map((product) => (
                <tr
                  key={product.id}
                  className="hover:bg-zinc-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-zinc-100 rounded-sm overflow-hidden flex-shrink-0">
                        <img
                          src={product.images[0] as string}
                          alt=""
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-sm tracking-tighter uppercase">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        product.status === "active" ? "nike" : "secondary"
                      }
                    >
                      {product.status || "active"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <p
                      className={`text-sm font-bold ${
                        product.stock! < 10 ? "text-red-500" : "text-zinc-600"
                      }`}
                    >
                      {product.stock} in stock
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm">
                      {formatPrice(product.price)}
                    </p>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <Link href={`/admin/products/${product.id}`}>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 hover:bg-white border border-transparent hover:border-zinc-200"
                        >
                          <Edit2 className="w-4 h-4 text-gray-500" />
                        </Button>
                      </Link>
                      <DeleteProductButton id={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
