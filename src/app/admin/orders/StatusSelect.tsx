"use client";

import { useTransition } from "react";
import { updateOrderStatus } from "@/lib/actions/admin";
import { toast } from "react-hot-toast";

const statuses = ["pending", "processing", "shipped", "delivered", "cancelled"];

export function StatusSelect({
  orderId,
  currentStatus,
}: {
  orderId: string;
  currentStatus: string;
}) {
  const [isPending, startTransition] = useTransition();

  const handleChange = (newStatus: string) => {
    startTransition(async () => {
      try {
        await updateOrderStatus(orderId, newStatus);
        toast.success("Order status updated");
      } catch (error) {
        toast.error("Failed to update status");
      }
    });
  };

  return (
    <select
      disabled={isPending}
      value={currentStatus}
      onChange={(e) => handleChange(e.target.value)}
      className="text-xs font-bold uppercase tracking-tighter bg-zinc-50 border border-zinc-200 rounded-sm px-2 py-1 outline-none focus:ring-1 focus:ring-black transition-all disabled:opacity-50"
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
