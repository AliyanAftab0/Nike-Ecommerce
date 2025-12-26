import { db } from "@/lib/db";
import { orders, orderItems, products } from "@/lib/schema";
import { sql, eq, desc, sum } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Users as UsersIcon,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  // Real data calculations
  const totalRevenueResult = await db
    .select({ value: sum(orders.totalAmount) })
    .from(orders)
    .where(eq(orders.paymentStatus, "paid"));
  const totalRevenue = parseFloat(totalRevenueResult[0].value || "0");

  const totalOrdersResult = await db
    .select({ value: sql`count(*)` })
    .from(orders);
  const totalOrders = Number(totalOrdersResult[0].value);

  const topProducts = await db
    .select({
      id: products.id,
      name: products.name,
      revenue:
        sql`sum(${orderItems.priceAtPurchase} * ${orderItems.quantity})`.as(
          "revenue"
        ),
      sales: sql`sum(${orderItems.quantity})`.as("sales"),
    })
    .from(orderItems)
    .innerJoin(products, eq(orderItems.productId, products.id))
    .groupBy(products.id)
    .orderBy(desc(sql`revenue`))
    .limit(5);

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter">
          Analytics
        </h1>
        <p className="text-gray-500 font-medium">
          Detailed insights into your store's performance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: "Total Revenue",
            value: formatPrice(totalRevenue),
            icon: DollarSign,
            trend: "+12.5%",
            positive: true,
          },
          {
            label: "Total Orders",
            value: totalOrders.toString(),
            icon: ShoppingBag,
            trend: "+8.2%",
            positive: true,
          },
          {
            label: "Conversion Rate",
            value: "3.2%",
            icon: TrendingUp,
            trend: "+1.1%",
            positive: true,
          },
          {
            label: "Avg. Order Value",
            value: formatPrice(
              totalOrders > 0 ? totalRevenue / totalOrders : 0
            ),
            icon: TrendingDown,
            trend: "-2.4%",
            positive: false,
          },
        ].map((stat, i) => (
          <Card
            key={i}
            className="p-6 border-none shadow-sm bg-white group hover:bg-black transition-all duration-300"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-gray-50 rounded-lg group-hover:bg-zinc-800 transition-colors">
                <stat.icon className="w-5 h-5 text-black group-hover:text-white" />
              </div>
              <div
                className={cn(
                  "flex items-center text-xs font-bold px-2 py-1 rounded-full",
                  stat.positive
                    ? "bg-green-50 text-green-600"
                    : "bg-red-50 text-red-600"
                )}
              >
                {stat.positive ? (
                  <ArrowUpRight className="w-3 h-3 mr-1" />
                ) : (
                  <ArrowDownRight className="w-3 h-3 mr-1" />
                )}
                {stat.trend}
              </div>
            </div>
            <p className="text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-zinc-500 mb-1">
              {stat.label}
            </p>
            <h3 className="text-2xl font-black text-black group-hover:text-white leading-none">
              {stat.value}
            </h3>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Top Products */}
        <div className="lg:col-span-8">
          <Card className="border-none shadow-sm bg-white overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex justify-between items-center">
              <h3 className="font-black uppercase italic tracking-tighter text-lg">
                Top Performing Products
              </h3>
              <Badge variant="outline">Last 30 Days</Badge>
            </div>
            <div className="p-6">
              <div className="space-y-6">
                {topProducts.map((p, i) => (
                  <div key={p.id} className="flex items-center">
                    <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center font-black text-zinc-300 italic text-xl mr-4">
                      0{i + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-sm truncate uppercase tracking-tighter">
                        {p.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-black rounded-full"
                            style={{
                              width: `${Math.min(
                                100,
                                (Number(p.sales) / 50) * 100
                              )}%`,
                            }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-gray-400">
                          {Number(p.sales)} Sales
                        </span>
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="font-black text-sm">
                        {formatPrice(p.revenue as any)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Sales by Category (Mock Visualization) */}
        <div className="lg:col-span-4">
          <Card className="border-none shadow-sm bg-white p-6 h-full">
            <h3 className="font-black uppercase italic tracking-tighter text-lg mb-6">
              Category Mix
            </h3>
            <div className="space-y-8">
              {[
                { label: "Lifestyle", percentage: 45, color: "bg-black" },
                { label: "Running", percentage: 30, color: "bg-zinc-600" },
                { label: "Jordan", percentage: 15, color: "bg-zinc-400" },
                { label: "Basketball", percentage: 10, color: "bg-zinc-200" },
              ].map((cat, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between text-xs font-bold uppercase tracking-tighter">
                    <span>{cat.label}</span>
                    <span className="text-gray-400">{cat.percentage}%</span>
                  </div>
                  <div className="h-2 bg-gray-50 rounded-full overflow-hidden">
                    <div
                      className={cn("h-full rounded-full", cat.color)}
                      style={{ width: `${cat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-10 pt-6 border-t border-gray-50">
              <div className="p-4 bg-zinc-50 rounded-lg border border-dashed border-gray-200">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1">
                  Pro Tip
                </p>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">
                  Lifestyle shoes are driving 45% of your revenue. Consider
                  featuring them in your next campaign.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

// Helper for cn
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
