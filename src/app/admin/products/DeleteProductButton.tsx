"use client";

import { useTransition } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { deleteProduct } from "@/lib/actions/admin";
import { toast } from "react-hot-toast";

export function DeleteProductButton({ id }: { id: string }) {
  const [isPending, startTransition] = useTransition();

  const handleDelete = () => {
    if (confirm("Are you sure you want to delete this product?")) {
      startTransition(async () => {
        try {
          await deleteProduct(id);
          toast.success("Product deleted successfully");
        } catch (error) {
          toast.error("Failed to delete product");
        }
      });
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      disabled={isPending}
      onClick={handleDelete}
      className="h-8 w-8 hover:bg-red-50 border border-transparent hover:border-red-100 group"
    >
      <Trash2
        className={`w-4 h-4 text-gray-400 group-hover:text-red-500 ${
          isPending ? "animate-pulse" : ""
        }`}
      />
    </Button>
  );
}
