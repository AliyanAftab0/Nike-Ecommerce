import { db } from "@/lib/db";
import { orders, users } from "@/lib/schema";
import { desc, eq } from "drizzle-orm";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";
import { StatusSelect } from "./StatusSelect";

export default async function AdminOrdersPage() {
  const allOrders = await db
    .select({
      id: orders.id,
      status: orders.status,
      paymentStatus: orders.paymentStatus,
      totalAmount: orders.totalAmount,
      createdAt: orders.createdAt,
      userName: users.name,
      userEmail: users.email,
    })
    .from(orders)
    .leftJoin(users, eq(orders.userId, users.id))
    .orderBy(desc(orders.createdAt));

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-1">
          Orders
        </h1>
        <p className="text-gray-500 font-medium">
          Monitor and manage customer orders and fulfillment.
        </p>
      </div>

      <div className="bg-white rounded-sm shadow-sm border border-zinc-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-zinc-50 text-xs font-bold uppercase tracking-tighter text-gray-500 border-b border-zinc-100">
                <th className="px-6 py-4">Order ID</th>
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Amount</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-50">
              {allOrders.map((order) => (
                <tr
                  key={order.id}
                  className="hover:bg-zinc-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm tracking-tighter uppercase">
                      #{order.id.slice(0, 8)}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-bold text-sm">{order.userName}</p>
                      <p className="text-xs text-gray-400">{order.userEmail}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 font-bold text-sm">
                    {formatPrice(order.totalAmount)}
                  </td>
                  <td className="px-6 py-4">
                    <StatusSelect
                      orderId={order.id}
                      currentStatus={order.status}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={
                        order.paymentStatus === "succeeded"
                          ? "nike"
                          : "secondary"
                      }
                    >
                      {order.paymentStatus}
                    </Badge>
                  </td>
                </tr>
              ))}
              {allOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={6}
                    className="px-6 py-12 text-center text-gray-500 text-sm"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
