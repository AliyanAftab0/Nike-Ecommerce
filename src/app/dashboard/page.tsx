import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { orders } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Package, ChevronRight } from "lucide-react";
import Link from "next/link";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const recentOrders = await db.query.orders.findMany({
    where: eq(orders.userId, session.user.id),
    limit: 5,
    orderBy: [desc(orders.createdAt)],
  });

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          Member Dashboard
        </h1>
        <p className="text-gray-500">Welcome back, {session.user.name}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-zinc-50 p-6 rounded-sm border border-zinc-100">
          <h3 className="font-bold uppercase tracking-tighter text-xs text-gray-400 mb-2">
            Total Orders
          </h3>
          <p className="text-2xl font-black italic tracking-tighter">
            {recentOrders.length}
          </p>
        </div>
        <div className="bg-zinc-50 p-6 rounded-sm border border-zinc-100">
          <h3 className="font-bold uppercase tracking-tighter text-xs text-gray-400 mb-2">
            Member Since
          </h3>
          <p className="text-2xl font-black italic tracking-tighter">
            {new Date(session.user.createdAt).getFullYear()}
          </p>
        </div>
      </div>

      <section className="space-y-6">
        <div className="flex justify-between items-end">
          <h2 className="text-xl font-bold uppercase italic tracking-tighter">
            Recent Orders
          </h2>
          <Link
            href="/dashboard/orders"
            className="text-xs font-bold underline underline-offset-4 uppercase"
          >
            View All
          </Link>
        </div>

        {recentOrders.length > 0 ? (
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <Link
                key={order.id}
                href={`/dashboard/orders/${order.id}`}
                className="flex items-center justify-between p-4 border border-gray-100 rounded-sm hover:bg-zinc-50 transition-colors group"
              >
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-100 p-3 rounded-full">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm uppercase tracking-tighter">
                      Order #{order.id.slice(0, 8)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {new Date(order.createdAt!).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <p className="font-bold text-sm">
                    {formatPrice(order.totalAmount)}
                  </p>
                  <ChevronRight className="w-4 h-4 text-gray-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-12 text-center bg-zinc-50 rounded-sm border border-dashed border-gray-200">
            <p className="text-gray-500 text-sm">
              You haven't placed any orders yet.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
