import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { User, Mail, Shield, Camera, Bell } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default async function DashboardSettingsPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    redirect("/login");
  }

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-2">
          Account Settings
        </h1>
        <p className="text-gray-500">
          Manage your profile and privacy preferences.
        </p>
      </div>

      {/* Profile Section */}
      <section className="space-y-6">
        <div className="flex items-center space-x-2 pb-2 border-b-2 border-black w-fit">
          <User className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase italic tracking-tighter">
            Profile Details
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Display Name
            </label>
            <div className="flex items-center space-x-3 p-4 bg-zinc-50 rounded-sm border border-transparent focus-within:border-black transition-all group">
              <User className="w-4 h-4 text-gray-300 group-focus-within:text-black" />
              <input
                type="text"
                defaultValue={session.user.name}
                className="bg-transparent w-full text-sm font-bold uppercase tracking-tight focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400">
              Email Address
            </label>
            <div className="flex items-center space-x-3 p-4 bg-zinc-100 rounded-sm border border-zinc-200 cursor-not-allowed">
              <Mail className="w-4 h-4 text-gray-400" />
              <input
                type="email"
                readOnly
                defaultValue={session.user.email}
                className="bg-transparent w-full text-sm font-bold tracking-tight outline-none text-gray-500"
              />
            </div>
            <p className="text-[10px] text-gray-400 font-medium">
              Email is linked to your account and cannot be changed.
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-6 pt-4">
          <div className="relative group">
            {session.user.image ? (
              <img
                src={session.user.image}
                className="w-20 h-20 rounded-full object-cover border-4 border-gray-100 group-hover:border-black transition-all"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-zinc-100 flex items-center justify-center border-4 border-gray-100 group-hover:border-black transition-all">
                <span className="text-2xl font-black uppercase italic tracking-tighter">
                  {session.user.name.charAt(0)}
                </span>
              </div>
            )}
            <button className="absolute bottom-0 right-0 bg-black text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform">
              <Camera className="w-3 h-3" />
            </button>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-tight text-sm">
              Profile Picture
            </h4>
            <p className="text-xs text-gray-500 mb-3">
              JPG, PNG or GIF. Max size 2MB.
            </p>
            <button className="text-[10px] font-black uppercase tracking-widest underline underline-offset-4 hover:text-nike-red transition-colors">
              Remove Image
            </button>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center space-x-2 pb-2 border-b-2 border-black w-fit">
          <Shield className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase italic tracking-tighter">
            Security
          </h2>
        </div>

        <div className="p-6 bg-zinc-50 rounded-sm border border-zinc-100 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-1">
            <h4 className="font-bold uppercase tracking-tight text-sm">
              Password
            </h4>
            <p className="text-xs text-gray-500 italic">
              Last updated 3 months ago
            </p>
          </div>
          <Button
            variant="outline"
            className="text-[10px] font-black uppercase tracking-widest border-black hover:bg-black hover:text-white transition-all px-8 py-3"
          >
            Change Password
          </Button>
        </div>
      </section>

      {/* Preferences Section */}
      <section className="space-y-6 pt-6">
        <div className="flex items-center space-x-2 pb-2 border-b-2 border-black w-fit">
          <Bell className="w-5 h-5" />
          <h2 className="text-xl font-bold uppercase italic tracking-tighter">
            Notifications
          </h2>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-sm">
            <div className="space-y-1">
              <h4 className="font-bold uppercase tracking-tight text-xs">
                Email Notifications
              </h4>
              <p className="text-[10px] text-gray-500">
                Updates on your orders and member benefits.
              </p>
            </div>
            <div className="w-10 h-6 bg-black rounded-full p-1 flex justify-end">
              <div className="w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-100 rounded-sm opacity-50">
            <div className="space-y-1">
              <h4 className="font-bold uppercase tracking-tight text-xs">
                SMS Updates
              </h4>
              <p className="text-[10px] text-gray-500">
                Real-time shipping notifications (Requires phone verification).
              </p>
            </div>
            <div className="w-10 h-6 bg-gray-200 rounded-full p-1">
              <div className="w-4 h-4 bg-white rounded-full shadow-sm" />
            </div>
          </div>
        </div>
      </section>

      <div className="pt-10 flex justify-end space-x-4 border-t border-gray-100">
        <Button
          variant="ghost"
          className="text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-black"
        >
          Discard Changes
        </Button>
        <Button className="bg-black text-white text-[10px] font-black uppercase tracking-widest px-10 py-4 hover:bg-gray-800 transition-colors shadow-xl">
          Save Settings
        </Button>
      </div>
    </div>
  );
}
