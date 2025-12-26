"use client";

import Link from "next/link";
import { SearchOverlay } from "@/components/search/SearchOverlay";
import { Search, ShoppingBag, Heart, User, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { useCart } from "@/store/useCart";

const navLinks = [
  { name: "New & Featured", href: "/shop?filter=new" },
  { name: "Men", href: "/shop?category=men" },
  { name: "Women", href: "/shop?category=women" },
  { name: "Kids", href: "/shop?category=kids" },
  { name: "Sale", href: "/shop?filter=sale" },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const { data: session, isPending } = useSession();
  const { items, getTotalItems } = useCart();
  const [cartCount, setCartCount] = useState(0);
  const router = useRouter();

  useEffect(() => {
    setCartCount(getTotalItems());
  }, [items, getTotalItems]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
  };

  return (
    <>
      {/* Promo Bar - Scrolls away */}
      <div className="bg-nike-light-gray py-2 text-center text-[11px] font-bold uppercase tracking-widest border-b border-nike-platinum">
        <div className="container mx-auto px-4 flex justify-center items-center space-x-4">
          <span>Free Shipping for Nike Members</span>
          <span className="text-gray-400">|</span>
          <Link href="/signup" className="underline underline-offset-2">
            Join Us
          </Link>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 w-full transition-colors duration-300",
          isScrolled
            ? "bg-white/90 backdrop-blur-lg shadow-sm text-black"
            : "bg-white text-black"
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between transition-all duration-300",
            isScrolled ? "h-14" : "h-16 lg:h-20"
          )}
        >
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <svg
              className="h-16 w-16"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="135.5 361.38 1000 356.39"
            >
              <path d="M245.8075 717.62406c-29.79588-1.1837-54.1734-9.3368-73.23459-24.4796-3.63775-2.8928-12.30611-11.5663-15.21427-15.21427-15.21427-7.72958-12.98467-19.1785-16.48977-29.6734-10.7857-32.3061-5.23469-74.6989 15.87753-121.2243 18.0765-39.8316 45.96932-79.3366 94.63252-134.0508 7.16836-8.0511 28.51526-31.5969 28.65302-31.5969.051 0-1.11225 2.0153-2.57652 4.4694-12.65304 21.1938-23.47957 46.158-29.37751 67.7703-9.47448 34.6785-8.33163 64.4387 3.34693 87.5151 8.05611 15.898 21.86731 29.6684 37.3979 37.2806 27.18874 13.3214 66.9948 14.4235 115.60699 3.2245 3.34694-.7755 169.19363-44.801 368.55048-97.8366 199.35686-53.0408 362.49439-96.4029 362.51989-96.3672.056.046-463.16259 198.2599-703.62654 301.0914-38.08158 16.2806-48.26521 20.3928-66.16827 26.6785-45.76525 16.0714-86.76008 23.7398-119.89779 22.4235z" />
            </svg>
            <span className="font-black text-2xl italic tracking-tighter">
              NIKE
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-bold hover:text-gray-500 transition-colors uppercase"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-4">
            <div
              onClick={() => setIsSearchOpen(true)}
              className="hidden lg:flex items-center bg-gray-100 rounded-full px-4 py-2 hover:bg-gray-200 transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-400 ml-2 w-32 xl:w-48 text-left">
                Search
              </span>
            </div>

            <SearchOverlay
              isOpen={isSearchOpen}
              onClose={() => setIsSearchOpen(false)}
            />

            {/* Hidden on mobile, shown on md+ */}
            <Link href="/dashboard/wishlist" className="hidden md:block">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Heart className="w-6 h-6 text-black" />
              </Button>
            </Link>

            <Link href="/cart">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full relative"
              >
                <ShoppingBag className="w-6 h-6 text-black" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-black text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold animate-in zoom-in">
                    {cartCount}
                  </span>
                )}
              </Button>
            </Link>

            {/* Hidden on mobile, shown on md+ */}
            <div className="hidden md:flex items-center">
              {session ? (
                <div className="flex items-center space-x-3">
                  <Link
                    href={
                      (session.user as any).role === "admin"
                        ? "/admin"
                        : "/dashboard"
                    }
                    className="group relative"
                  >
                    {session.user.image ? (
                      <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-transparent group-hover:border-black transition-all">
                        <img
                          src={session.user.image}
                          alt={session.user.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-gray-200 transition-colors">
                        <span className="text-[10px] font-black uppercase">
                          {session.user.name.charAt(0)}
                        </span>
                      </div>
                    )}
                  </Link>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleSignOut}
                    className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black px-2"
                  >
                    Sign Out
                  </Button>
                </div>
              ) : (
                <Link href="/login">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="w-6 h-6 text-black" />
                  </Button>
                </Link>
              )}
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden rounded-full"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </Button>
          </div>
        </Container>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMobileMenuOpen(false)}
                className="fixed inset-0 bg-black/50 backdrop-blur-sm z-60 md:hidden"
              />
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed right-0 top-0 bottom-0 w-[80%] max-w-sm bg-white z-[70] p-8 shadow-2xl md:hidden overflow-y-auto"
              >
                <div className="flex justify-between items-center mb-8">
                  <span className="font-black text-xl italic tracking-tighter">
                    MENU
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <X className="w-8 h-8" />
                  </Button>
                </div>

                {/* Account Section in Mobile Menu */}
                <div className="mb-10 pb-10 border-b border-gray-100">
                  {session ? (
                    <div className="space-y-6">
                      <div className="flex items-center space-x-4">
                        {session.user.image ? (
                          <img
                            src={session.user.image}
                            alt={session.user.name}
                            className="w-12 h-12 rounded-full object-cover border border-gray-100"
                          />
                        ) : (
                          <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center font-black text-sm uppercase">
                            {session.user.name.charAt(0)}
                          </div>
                        )}
                        <div>
                          <p className="font-black uppercase italic tracking-tighter text-lg leading-tight">
                            {session.user.name}
                          </p>
                          <p className="text-xs text-gray-500 font-medium">
                            {session.user.email}
                          </p>
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-3">
                        <Link
                          href={
                            (session.user as any).role === "admin"
                              ? "/admin"
                              : "/dashboard"
                          }
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center space-x-2 py-3 bg-zinc-50 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-colors"
                        >
                          <User className="w-4 h-4" />
                          <span>Profile</span>
                        </Link>
                        <Link
                          href="/dashboard/wishlist"
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="flex items-center justify-center space-x-2 py-3 bg-zinc-50 rounded-lg text-[10px] font-black uppercase tracking-widest hover:bg-gray-100 transition-colors"
                        >
                          <Heart className="w-4 h-4" />
                          <span>Wishlist</span>
                        </Link>
                      </div>
                      <Button
                        variant="outline"
                        onClick={() => {
                          handleSignOut();
                          setIsMobileMenuOpen(false);
                        }}
                        className="w-full h-12 text-[10px] font-black uppercase tracking-widest border-red-50 text-red-600 hover:bg-red-50 hover:border-red-100"
                      >
                        Sign Out
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">
                        Account
                      </p>
                      <Link
                        href="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between w-full p-4 bg-black text-white rounded-lg group"
                      >
                        <span className="font-black uppercase italic tracking-tighter text-xl">
                          Sign In
                        </span>
                        <User className="w-6 h-6 group-hover:scale-110 transition-transform" />
                      </Link>
                      <p className="text-[10px] text-gray-400 font-medium text-center">
                        Join us to get the best of Nike.
                      </p>
                    </div>
                  )}
                </div>

                <nav className="flex flex-col space-y-6">
                  <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">
                    Navigation
                  </p>
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-3xl font-black uppercase italic tracking-tighter hover:translate-x-2 transition-transform duration-300 flex items-center justify-between group"
                    >
                      <span>{link.name}</span>
                      <span className="opacity-0 group-hover:opacity-100 text-gray-300 transition-opacity">
                        →
                      </span>
                    </Link>
                  ))}
                </nav>

                <div className="mt-12 pt-8 border-t border-gray-100">
                  <div className="flex flex-col space-y-4">
                    <Link
                      href="/shop"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-bold uppercase tracking-tighter hover:text-gray-500 transition-colors"
                    >
                      Shop All
                    </Link>
                    <Link
                      href="/cart"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-bold uppercase tracking-tighter hover:text-gray-500 transition-colors"
                    >
                      Shopping Bag ({cartCount})
                    </Link>
                    <Link
                      href="/support"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-bold uppercase tracking-tighter hover:text-gray-500 transition-colors text-gray-400"
                    >
                      Get Help
                    </Link>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
