import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { addresses } from "@/lib/schema";
import { eq, desc } from "drizzle-orm";
import { MapPin, Plus, Home, Trash2, Edit2 } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";

export default async function DashboardAddressesPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  const userAddresses = await db.query.addresses.findMany({
    where: eq(addresses.userId, session.user.id),
    orderBy: [desc(addresses.isDefault), desc(addresses.createdAt)],
  });

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
            Saved Addresses
          </h1>
          <p className="text-gray-500">
            Manage your shipping and billing locations.
          </p>
        </div>
        <button className="flex items-center space-x-2 bg-black text-white px-6 py-3 text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Add New Address</span>
        </button>
      </div>

      {userAddresses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {userAddresses.map((address) => (
            <div
              key={address.id}
              className="group p-6 border border-gray-100 rounded-sm bg-white hover:border-gray-300 transition-all relative overflow-hidden flex flex-col justify-between h-full"
            >
              {address.isDefault && (
                <div className="absolute top-0 left-0 w-full h-1 bg-black" />
              )}

              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="bg-zinc-50 p-2 rounded-full">
                      <Home className="w-4 h-4" />
                    </div>
                    <span className="font-bold uppercase tracking-tight text-sm truncate max-w-[150px]">
                      {address.name}
                    </span>
                  </div>
                  {address.isDefault && (
                    <Badge variant="nike" className="text-[8px] px-2 py-0.5">
                      Default
                    </Badge>
                  )}
                </div>

                <div className="space-y-1 text-sm text-gray-500 font-medium">
                  <p>{address.street}</p>
                  <p>
                    {address.city}, {address.state} {address.postalCode}
                  </p>
                  <p className="uppercase tracking-widest text-[10px] text-gray-400">
                    {address.country}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-4 pt-6 mt-auto border-t border-gray-100">
                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black transition-colors">
                  <Edit2 className="w-3 h-3" />
                  <span>Edit</span>
                </button>
                <button className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 className="w-3 h-3" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="py-24 text-center bg-zinc-50 rounded-sm border border-dashed border-gray-200 flex flex-col items-center justify-center space-y-4">
          <div className="bg-white p-6 rounded-full shadow-sm">
            <MapPin className="w-12 h-12 text-gray-200" />
          </div>
          <div className="space-y-1">
            <h3 className="font-bold uppercase tracking-tight">
              No Saved Addresses
            </h3>
            <p className="text-gray-500 text-sm max-w-xs mx-auto">
              Add your shipping address for a faster checkout experience.
            </p>
          </div>
          <button className="mt-4 px-8 py-3 bg-black text-white text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors">
            Add Address
          </button>
        </div>
      )}
    </div>
  );
}
