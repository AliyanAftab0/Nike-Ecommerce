import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { orders, products, users } from "@/lib/schema";
import { eq, sql } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import {
  TrendingUp,
  ShoppingBag as OrderIcon,
  Users as UserIcon,
  Package as ProductIcon,
  AlertCircle,
} from "lucide-react";

export default async function AdminPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  // Role check: Only admin can access
  if (!session || (session.user as any).role !== "admin") {
    redirect("/");
  }

  // Fetch real statistics
  const [totalRevenueResult] = await db
    .select({
      sum: sql<string>`sum(total_amount)`,
    })
    .from(orders)
    .where(eq(orders.paymentStatus, "succeeded"));

  const totalOrdersResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(orders);
  const totalUsersResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(users);
  const totalProductsResult = await db
    .select({ count: sql<number>`count(*)` })
    .from(products);

  const lowStockProducts = await db
    .select()
    .from(products)
    .where(sql`stock < 10`)
    .limit(5);

  const stats = [
    {
      name: "Total Revenue",
      value: formatPrice(totalRevenueResult?.sum || 0),
      icon: TrendingUp,
      change: "+12.5%",
      changeType: "positive",
    },
    {
      name: "Total Orders",
      value: totalOrdersResult[0]?.count || 0,
      icon: OrderIcon,
      change: "+5.2%",
      changeType: "positive",
    },
    {
      name: "Total Users",
      value: totalUsersResult[0]?.count || 0,
      icon: UserIcon,
      change: "+3.1%",
      changeType: "positive",
    },
    {
      name: "Products",
      value: totalProductsResult[0]?.count || 0,
      icon: ProductIcon,
      change: "Stable",
      changeType: "neutral",
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          Administrator Overview
        </h1>
        <p className="text-gray-500 font-medium">
          Real-time performance analytics for your Nike store.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div
            key={stat.name}
            className="bg-white p-6 rounded-sm shadow-sm border border-zinc-100 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-zinc-50 rounded-md">
                <stat.icon className="w-5 h-5 text-black" />
              </div>
              <span
                className={`text-xs font-bold px-2 py-1 rounded-full ${
                  stat.changeType === "positive"
                    ? "bg-green-50 text-green-600"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {stat.change}
              </span>
            </div>
            <div>
              <h3 className="font-bold uppercase tracking-tighter text-xs text-gray-400 mb-1">
                {stat.name}
              </h3>
              <p className="text-2xl font-black italic tracking-tighter">
                {stat.value}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Low Stock Alerts */}
        <section className="bg-white p-8 rounded-sm shadow-sm border border-zinc-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-xl font-bold uppercase italic tracking-tighter flex items-center">
              <AlertCircle className="w-5 h-5 mr-2 text-red-500" />
              Low Stock Alerts
            </h2>
          </div>

          {lowStockProducts.length > 0 ? (
            <div className="space-y-4">
              {lowStockProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between py-3 border-b border-zinc-50 last:border-none"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-10 h-10 bg-zinc-100 rounded-sm overflow-hidden">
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
                  <div className="text-right">
                    <p
                      className={`font-black text-sm italic ${
                        product.stock === 0 ? "text-red-500" : "text-orange-500"
                      }`}
                    >
                      {product.stock} LEFT
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center py-10 text-gray-400 font-medium">
              No low stock alerts at this time.
            </p>
          )}
        </section>

        {/* Sales Chart Placeholder */}
        <section className="bg-white p-8 rounded-sm shadow-sm border border-zinc-100 flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold uppercase italic tracking-tighter mb-8 self-start">
            Sales Performance
          </h2>
          <div className="w-full h-48 bg-zinc-50 rounded-sm border border-dashed border-zinc-200 flex items-center justify-center">
            <p className="text-gray-400 font-medium">
              Revenue Chart Integration
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
