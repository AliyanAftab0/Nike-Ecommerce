import { db } from "@/lib/db";
import { users } from "@/lib/schema";
import { count, desc } from "drizzle-orm";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { format } from "date-fns";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const allUsers = await db.select().from(users).orderBy(desc(users.createdAt));
  const totalUsers = await db.select({ value: count() }).from(users);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter">
            Users
          </h1>
          <p className="text-gray-500 font-medium">
            Manage your customer base and administrative roles
          </p>
        </div>
        <Badge variant="nike" className="text-sm px-4 py-1">
          {totalUsers[0].value} Total Users
        </Badge>
      </div>

      <div className="bg-white rounded-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  User
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Role
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500">
                  Joined
                </th>
                <th className="px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-500 text-right">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {allUsers.map((user) => (
                <tr
                  key={user.id}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-zinc-100 flex items-center justify-center text-sm font-bold text-black border border-gray-200">
                        {user.name?.[0]?.toUpperCase() || "U"}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge
                      variant={user.role === "admin" ? "nike" : "outline"}
                      className="capitalize text-[10px] px-2 py-0"
                    >
                      {user.role}
                    </Badge>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {format(user.createdAt, "MMM d, yyyy")}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Badge
                      variant="outline"
                      className="text-[10px] px-2 py-0 text-green-600 bg-green-50 border-green-100"
                    >
                      Active
                    </Badge>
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
