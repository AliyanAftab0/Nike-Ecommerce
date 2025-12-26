"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Card } from "@/components/ui/Card";
import { formatPrice } from "@/lib/utils";
import { Truck, CreditCard, Lock } from "lucide-react";

export default function CheckoutPage() {
  return (
    <div className="py-12 bg-zinc-50 min-h-screen">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Checkout Form */}
          <div className="lg:col-span-8 space-y-8">
            <h1 className="text-3xl font-black uppercase italic tracking-tighter mb-8 bg-white p-6 rounded-sm shadow-sm">
              Checkout
            </h1>

            {/* Delivery Options */}
            <section className="bg-white p-8 rounded-sm shadow-sm space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <Truck className="w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-tighter">
                  Delivery Options
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-tighter">
                    First Name
                  </label>
                  <Input placeholder="First Name" className="h-12" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-tighter">
                    Last Name
                  </label>
                  <Input placeholder="Last Name" className="h-12" />
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-sm font-bold uppercase tracking-tighter">
                  Address
                </label>
                <Input placeholder="Street Address" className="h-12" />
                <Input
                  placeholder="Apt, Suite, Unit (optional)"
                  className="h-12"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-tighter">
                    City
                  </label>
                  <Input placeholder="City" className="h-12" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-tighter">
                    State
                  </label>
                  <Input placeholder="State" className="h-12" />
                </div>
                <div className="space-y-4">
                  <label className="text-sm font-bold uppercase tracking-tighter">
                    Postal Code
                  </label>
                  <Input placeholder="Postal Code" className="h-12" />
                </div>
              </div>
            </section>

            {/* Payment Section Placeholder */}
            <section className="bg-white p-8 rounded-sm shadow-sm space-y-6">
              <div className="flex items-center space-x-3 mb-4">
                <CreditCard className="w-6 h-6" />
                <h2 className="text-xl font-bold uppercase tracking-tighter">
                  Payment
                </h2>
              </div>

              <div className="p-4 bg-gray-50 border border-dashed border-gray-300 rounded-sm text-center">
                <p className="text-gray-500 font-medium mb-4">
                  Stripe Element will be integrated here.
                </p>
                <div className="flex justify-center space-x-4 opacity-50 grayscale">
                  <span className="font-bold text-xs border border-black px-2 py-1 italic">
                    VISA
                  </span>
                  <span className="font-bold text-xs border border-black px-2 py-1 italic">
                    AMEX
                  </span>
                  <span className="font-bold text-xs border border-black px-2 py-1 italic">
                    MASTERCARD
                  </span>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-xs text-gray-500">
                <Lock className="w-3 h-3" />
                <span>Your payment information is encrypted and secure.</span>
              </div>
            </section>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 h-fit">
            <Card className="p-8 space-y-6 shadow-sm border-none bg-white">
              <h2 className="text-xl font-bold uppercase italic tracking-tighter border-b pb-4">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Subtotal</span>
                  <span className="font-medium">$269.99</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Delivery</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tax</span>
                  <span className="font-medium">$18.90</span>
                </div>
                <div className="border-t border-gray-200 pt-4 flex justify-between items-center">
                  <span className="font-bold text-lg uppercase tracking-tighter italic">
                    Total
                  </span>
                  <span className="font-black text-2xl tracking-tighter italic">
                    $288.89
                  </span>
                </div>
              </div>

              <Button
                variant="nike"
                className="w-full h-16 text-lg mt-6 shadow-lg shadow-black/10"
              >
                Order and Pay
              </Button>
            </Card>
          </div>
        </div>
      </Container>
    </div>
  );
}
