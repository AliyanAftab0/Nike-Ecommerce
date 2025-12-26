"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Badge } from "@/components/ui/Badge";
import { toast } from "react-hot-toast";
import {
  Globe,
  Mail,
  Bell,
  ShieldCheck,
  Save,
  CreditCard,
  Truck,
} from "lucide-react";

export default function AdminSettingsPage() {
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      toast.success("Settings saved successfully");
    }, 1000);
  };

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter">
          Store Settings
        </h1>
        <p className="text-gray-500 font-medium">
          Configure your store's global parameters and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Navigation Tabs (Simulated) */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { label: "General", icon: Globe, active: true },
            { label: "Payments", icon: CreditCard, active: false },
            { label: "Shipping", icon: Truck, active: false },
            { label: "Notifications", icon: Bell, active: false },
            { label: "Security", icon: ShieldCheck, active: false },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-md font-bold uppercase tracking-tighter text-xs transition-all ${
                item.active
                  ? "bg-black text-white"
                  : "text-gray-500 hover:bg-gray-100 hover:text-black"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        {/* Settings Form */}
        <div className="lg:col-span-9">
          <Card className="border-none shadow-sm bg-white p-8">
            <form onSubmit={handleSave} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-tighter text-gray-500">
                    Store Name
                  </label>
                  <Input defaultValue="Nike E-Commerce" className="h-12" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-tighter text-gray-500">
                    Support Email
                  </label>
                  <Input
                    defaultValue="support@nike-ecom.com"
                    className="h-12"
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <label className="text-xs font-bold uppercase tracking-tighter text-gray-500">
                    Store Description
                  </label>
                  <textarea
                    className="w-full min-h-[100px] rounded-md border border-gray-100 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-gray-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                    defaultValue="Official Nike e-commerce platform featuring the latest footwear, apparel, and equipment."
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100">
                <h3 className="font-bold uppercase tracking-tighter mb-4 text-sm">
                  Store Status
                </h3>
                <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-lg border border-gray-100">
                  <div>
                    <p className="font-bold text-sm">Maintenance Mode</p>
                    <p className="text-xs text-gray-500">
                      Temporarily disable public access to the storefront
                    </p>
                  </div>
                  <Badge variant="outline" className="bg-white text-gray-400">
                    Disabled
                  </Badge>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  variant="nike"
                  disabled={isLoading}
                  className="px-8 h-12 flex items-center space-x-2"
                >
                  <Save className="w-4 h-4" />
                  <span>{isLoading ? "Saving..." : "Save Changes"}</span>
                </Button>
              </div>
            </form>
          </Card>

          {/* Additional Info */}
          <div className="mt-8 flex items-center space-x-4 p-4 bg-green-50 rounded-lg border border-green-100">
            <ShieldCheck className="w-5 h-5 text-green-600" />
            <p className="text-sm text-green-700 font-medium">
              SSL is enabled and your connection to the admin portal is secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
