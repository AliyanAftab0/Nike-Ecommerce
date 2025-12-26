import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { orders } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Package, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function DashboardOrdersPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const allOrders = await db.query.orders.findMany({
    where: eq(orders.userId, session.user.id),
    orderBy: [desc(orders.createdAt)],
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          Your Orders
        </h1>
        <p className="text-gray-500">Manage and track your Nike orders.</p>
      </div>

      {allOrders.length > 0 ? (
        <div className="space-y-4">
          {allOrders.map((order) => (
            <div
              key={order.id}
              className="flex flex-col p-6 border border-gray-100 rounded-sm hover:border-gray-300 transition-all bg-white shadow-sm hover:shadow-md group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-zinc-50 p-3 rounded-full group-hover:bg-black group-hover:text-white transition-colors">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-tighter">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-gray-400 font-medium">
                      Placed on{" "}
                      {new Date(order.createdAt!).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Badge
                    variant={order.status === "delivered" ? "success" : "nike"}
                  >
                    {order.status}
                  </Badge>
                  <p className="font-black text-lg tracking-tight">
                    {formatPrice(order.totalAmount)}
                  </p>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center justify-between pt-6 border-t border-gray-100 gap-4">
                <div className="text-xs text-gray-500">
                  Payment Status:{" "}
                  <span className="font-bold uppercase tracking-widest text-black">
                    {order.paymentStatus}
                  </span>
                </div>
                <Link
                  href={`/dashboard/orders/${order.id}`}
                  className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:pb-2 transition-all"
                >
                  <span>View Details</span>
                  <ChevronRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center bg-zinc-50 rounded-sm border border-dashed border-gray-200 flex flex-col items-center justify-center space-y-4">
          <div className="bg-white p-6 rounded-full shadow-sm">
            <ShoppingBag className="w-12 h-12 text-gray-200" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold uppercase tracking-tight">
              No Orders Yet
            </h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              You haven't placed any orders. Start shopping to find your gear!
            </p>
          </div>
          <Link href="/shop">
            <button className="mt-4 px-8 py-3 bg-black text-white text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors">
              Continue Shopping
            </button>
          </Link>
        </div>
      )}
    </div>
  );
}
