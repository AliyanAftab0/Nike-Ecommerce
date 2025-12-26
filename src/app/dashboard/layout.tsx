"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import {
  User,
  ShoppingBag,
  Heart,
  MapPin,
  Settings,
  LogOut,
} from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const navItems = [
    { name: "Overview", href: "/dashboard", icon: User },
    { name: "Orders", href: "/dashboard/orders", icon: ShoppingBag },
    { name: "Wishlist", href: "/dashboard/wishlist", icon: Heart },
    { name: "Addresses", href: "/dashboard/addresses", icon: MapPin },
    { name: "Settings", href: "/dashboard/settings", icon: Settings },
  ];

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/login");
        },
      },
    });
  };

  return (
    <div className="py-12 bg-zinc-50 min-h-screen">
      <Container>
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-4 py-3 rounded-sm transition-all group font-bold uppercase tracking-tighter text-xs",
                    isActive
                      ? "bg-black text-white shadow-lg shadow-black/10 scale-[1.02]"
                      : "text-gray-500 hover:bg-white hover:shadow-sm hover:text-black"
                  )}
                >
                  <item.icon
                    className={cn(
                      "w-5 h-5 group-hover:scale-110 transition-transform",
                      isActive
                        ? "text-white"
                        : "text-gray-400 group-hover:text-black"
                    )}
                  />
                  <span>{item.name}</span>
                </Link>
              );
            })}
            <button
              onClick={handleLogout}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-sm hover:bg-red-50 text-red-500 transition-all font-bold uppercase tracking-tighter text-xs mt-8 group"
            >
              <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span>Logout</span>
            </button>
          </aside>

          {/* Main Content */}
          <main className="flex-1 bg-white p-8 rounded-sm shadow-sm min-h-[500px]">
            {children}
          </main>
        </div>
      </Container>
    </div>
  );
}
