"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";
import {
  BarChart3,
  Package,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
  LayoutDashboard,
} from "lucide-react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const auth = localStorage.getItem("admin_auth");
    const isLoginPage = pathname === "/admin/login";

    if (!auth && !isLoginPage) {
      router.push("/admin/login");
    } else {
      setIsAuthorized(!!auth || isLoginPage);
    }
    setIsLoading(false);
  }, [pathname, router]);

  const navItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Products", href: "/admin/products", icon: Package },
    { label: "Orders", href: "/admin/orders", icon: ShoppingBag },
    { label: "Users", href: "/admin/users", icon: Users },
    { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ];

  if (isLoading) return null;
  if (!isAuthorized && pathname !== "/admin/login") return null;

  // Render children only (without sidebar) for login page
  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  const handleLogout = () => {
    localStorage.removeItem("admin_auth");
    router.push("/admin/login");
  };

  return (
    <div className="flex min-h-screen bg-zinc-50">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-white text-black p-6 hidden lg:flex flex-col fixed inset-y-0 border-r border-gray-100">
        <div className="flex items-center space-x-2 mb-10 px-4">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            className="w-10 h-10"
          >
            <path d="M21 12c-5.197 0-9.412-3.418-10.412-8h2.024c.915 3.382 3.84 6 7.388 6H21v2z" />
          </svg>
          <span className="text-xl font-black uppercase italic tracking-tighter">
            Admin
          </span>
        </div>

        <nav className="flex-1 space-y-2">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center space-x-3 px-4 py-3 rounded-md transition-all font-bold uppercase tracking-tighter text-xs group",
                  isActive
                    ? "bg-black text-white"
                    : "text-gray-500 hover:bg-gray-50 hover:text-black"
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
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="pt-6 border-t border-gray-100 space-y-2">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-gray-50 transition-all font-bold uppercase tracking-tighter text-xs text-gray-500 hover:text-black"
          >
            <LogOut className="w-5 h-5" />
            <span>Sign Out</span>
          </button>
          <Link
            href="/"
            className="flex items-center space-x-3 px-4 py-3 rounded-md hover:bg-gray-50 transition-all font-bold uppercase tracking-tighter text-xs text-gray-500 hover:text-black"
          >
            <Package className="w-5 h-5" />
            <span>Back to Store</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 lg:ml-64 p-8">
        <Container className="max-w-7xl">{children}</Container>
      </main>
    </div>
  );
}
