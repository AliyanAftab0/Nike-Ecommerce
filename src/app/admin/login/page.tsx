"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { toast } from "react-hot-toast";

export default function AdminLoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simple "root" login as requested
    if (username === "root" && password === "root") {
      localStorage.setItem("admin_auth", "true");
      toast.success("Welcome back, Admin");
      // Trigger navigation event for sidebar updates if needed
      window.dispatchEvent(new Event("storage"));
      router.push("/admin");
    } else {
      toast.error("Invalid credentials");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full flex bg-white">
      {/* Visual Side (Left) - Hidden on mobile */}
      <div className="hidden lg:flex w-1/2 relative bg-black items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-10 bg-black/40" />
        <Image
          src="/hero_shoe_lifestyle_1766695698889.png"
          alt="Admin Portal"
          fill
          className="object-cover opacity-80"
          priority
        />
        <div className="relative z-20 text-white text-center p-12 space-y-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl font-black uppercase italic tracking-tighter"
          >
            Command Center
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-lg font-medium tracking-wide text-gray-200"
          >
            Manage orders, products, and analytics from one centralized
            dashboard.
          </motion.p>
        </div>
      </div>

      {/* Login Form Side (Right) */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-24 bg-zinc-50 lg:bg-white">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-10"
        >
          <div className="space-y-4 text-center lg:text-left">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="w-12 h-12 mx-auto lg:mx-0"
            >
              <path d="M21 12c-5.197 0-9.412-3.418-10.412-8h2.024c.915 3.382 3.84 6 7.388 6H21v2z" />
            </svg>
            <div>
              <h1 className="text-4xl font-black uppercase italic tracking-tighter text-black">
                Admin Access
              </h1>
              <p className="text-gray-500 font-medium mt-2">
                Please sign in to continue
              </p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-8">
            <div className="space-y-6">
              {/* Custom Floating Label Input - Username */}
              <div className="relative group">
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="block w-full px-0 py-4 text-xl font-bold text-black bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300"
                  placeholder="Username"
                  required
                />
                <label
                  htmlFor="username"
                  className="absolute text-sm font-bold uppercase tracking-widest text-gray-400 duration-300 transform -translate-y-6 scale-75 top-4 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black peer-focus:scale-75 peer-focus:-translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-gray-400"
                >
                  Username
                </label>
              </div>

              {/* Custom Floating Label Input - Password */}
              <div className="relative group">
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="block w-full px-0 py-4 text-xl font-bold text-black bg-transparent border-0 border-b-2 border-gray-200 appearance-none focus:outline-none focus:ring-0 focus:border-black peer transition-colors duration-300"
                  placeholder="Password"
                  required
                />
                <label
                  htmlFor="password"
                  className="absolute text-sm font-bold uppercase tracking-widest text-gray-400 duration-300 transform -translate-y-6 scale-75 top-4 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-black peer-focus:scale-75 peer-focus:-translate-y-6 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-placeholder-shown:text-gray-400"
                >
                  Password
                </label>
              </div>
            </div>

            <Button
              variant="nike"
              type="submit"
              disabled={isLoading}
              className="w-full h-14 text-base font-black uppercase tracking-widest shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all bg-black text-white hover:bg-gray-900 rounded-full"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Authenticating...
                </span>
              ) : (
                "Sign In"
              )}
            </Button>
          </form>

          <div className="pt-8 border-t border-gray-100 flex justify-center lg:justify-start">
            <button
              type="button"
              onClick={() => router.push("/")}
              className="text-sm font-bold text-gray-400 hover:text-black transition-colors flex items-center gap-2"
            >
              <span className="text-lg">←</span> Back to Store
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
