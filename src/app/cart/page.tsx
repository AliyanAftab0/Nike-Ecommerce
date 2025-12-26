"use client";

import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";

import { useCart } from "@/store/useCart";

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCart();
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) return null;

  const subtotal = items.reduce(
    (acc, item) => acc + parseFloat(item.price) * item.quantity,
    0
  );
  const shipping = subtotal > 150 ? 0 : 10.0;
  const total = subtotal + shipping;

  const handleUpdateQuantity = (id: string, size: string, delta: number) => {
    const item = items.find((i) => i.id === id && i.size === size);
    if (item) {
      updateQuantity(id, size, Math.max(1, item.quantity + delta));
    }
  };

  const handleRemoveItem = (id: string, size: string) => {
    removeItem(id, size);
  };

  return (
    <div className="py-12 min-h-screen">
      <Container>
        <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-10">
          Bag
        </h1>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-8 space-y-8">
              {items.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="flex space-x-6 py-6 border-b border-gray-100 last:border-none"
                >
                  <div className="w-24 h-24 sm:w-40 sm:h-40 bg-gray-100 rounded-sm overflow-hidden flex-shrink-0">
                    <Image
                      src={item.image}
                      alt={item.name}
                      width={200}
                      height={200}
                      className="object-cover w-full h-full"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <Link
                          href={`/shop/${item.id}`}
                          className="hover:underline font-bold text-lg"
                        >
                          {item.name}
                        </Link>
                        <p className="font-bold">{formatPrice(item.price)}</p>
                      </div>
                      <p className="text-sm text-gray-500 mb-2">
                        Size: {item.size}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center space-x-4 border-2 border-gray-100 rounded-full px-4 py-2">
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.size, -1)
                          }
                          className="hover:text-gray-500 cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-bold text-sm w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            handleUpdateQuantity(item.id, item.size, 1)
                          }
                          className="hover:text-gray-500 cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      <button
                        onClick={() => handleRemoveItem(item.id, item.size)}
                        className="text-gray-400 hover:text-black transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="lg:col-span-4">
              <Card className="p-8 space-y-6 shadow-none border-none bg-gray-50 sticky top-24">
                <h2 className="text-xl font-bold uppercase italic tracking-tighter">
                  Summary
                </h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      Estimated Shipping & Handling
                    </span>
                    <span className="font-medium">
                      {shipping === 0 ? "Free" : formatPrice(shipping)}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Estimated Tax</span>
                    <span className="font-medium">—</span>
                  </div>
                  <div className="border-t border-gray-200 pt-4 flex justify-between">
                    <span className="font-bold">Total</span>
                    <span className="font-bold text-lg">
                      {formatPrice(total)}
                    </span>
                  </div>
                </div>

                <Link href="/checkout">
                  <Button
                    variant="nike"
                    className="w-full h-14 mt-6 flex items-center justify-center space-x-2"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="w-5 h-5" />
                  </Button>
                </Link>

                <div className="pt-4">
                  <Link
                    href="/shop"
                    className="text-sm font-bold underline underline-offset-4 uppercase block text-center"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </Card>
            </div>
          </div>
        ) : (
          <div className="py-20 text-center space-y-6">
            <p className="text-gray-500 text-lg">Your bag is empty.</p>
            <Link href="/shop">
              <Button variant="nike">Shop Now</Button>
            </Link>
          </div>
        )}
      </Container>
    </div>
  );
}
