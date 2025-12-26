"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { upsertProduct } from "@/lib/actions/admin";
import { toast } from "react-hot-toast";

export function ProductForm({ product }: { product?: any }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    id: product?.id || null,
    name: product?.name || "",
    description: product?.description || "",
    category: product?.category || "Lifestyle",
    price: product?.price || 0,
    stock: product?.stock || 0,
    images: product?.images || [],
    status: product?.status || "active",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await upsertProduct(formData);
      toast.success(product ? "Product updated" : "Product created");
      router.push("/admin/products");
      router.refresh();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-w-2xl">
      <div className="space-y-4 bg-white p-6 rounded-sm border border-zinc-100">
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-tighter">
            Name
          </label>
          <Input
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-tighter">
            Description
          </label>
          <textarea
            className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-sm min-h-[100px] outline-none focus:ring-1 focus:ring-black"
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-tighter">
              Category
            </label>
            <select
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-sm outline-none focus:ring-1 focus:ring-black"
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
            >
              <option>Lifestyle</option>
              <option>Running</option>
              <option>Basketball</option>
              <option>Training</option>
            </select>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-tighter">
              Status
            </label>
            <select
              className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-sm outline-none focus:ring-1 focus:ring-black"
              value={formData.status}
              onChange={(e) =>
                setFormData({ ...formData, status: e.target.value })
              }
            >
              <option value="active">Active</option>
              <option value="draft">Draft</option>
              <option value="archived">Archived</option>
            </select>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-tighter">
              Price ($)
            </label>
            <Input
              type="number"
              step="0.01"
              value={formData.price}
              onChange={(e) =>
                setFormData({ ...formData, price: parseFloat(e.target.value) })
              }
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold uppercase tracking-tighter">
              Stock
            </label>
            <Input
              type="number"
              value={formData.stock}
              onChange={(e) =>
                setFormData({ ...formData, stock: parseInt(e.target.value) })
              }
              required
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold uppercase tracking-tighter">
            Image URL (one per line)
          </label>
          <textarea
            className="w-full p-3 bg-zinc-50 border border-zinc-200 rounded-sm min-h-[100px] outline-none focus:ring-1 focus:ring-black"
            value={formData.images.join("\n")}
            onChange={(e) =>
              setFormData({
                ...formData,
                images: e.target.value
                  .split("\n")
                  .filter((i) => i.trim() !== ""),
              })
            }
            required
            placeholder="https://example.com/image.jpg"
          />
        </div>
      </div>

      <div className="flex justify-end space-x-4">
        <Button
          type="button"
          variant="ghost"
          onClick={() => router.push("/admin/products")}
        >
          Cancel
        </Button>
        <Button type="submit" variant="nike" disabled={isLoading}>
          {isLoading
            ? "Saving..."
            : product
            ? "Update Product"
            : "Create Product"}
        </Button>
      </div>
    </form>
  );
}
