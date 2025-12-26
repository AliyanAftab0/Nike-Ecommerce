import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";

export default function OrderSuccessPage() {
  return (
    <div className="py-20 min-h-[calc(100vh-80px)] flex items-center">
      <Container className="max-w-2xl text-center">
        <div className="mb-8 flex justify-center">
          <div className="bg-green-50 p-6 rounded-full">
            <CheckCircle2 className="w-16 h-16 text-green-500" />
          </div>
        </div>

        <h1 className="text-4xl font-black uppercase italic tracking-tighter mb-4">
          Thanks for your order!
        </h1>
        <p className="text-lg text-gray-500 mb-8 font-medium">
          We've received your order and we're getting it ready to ship. Expect a
          confirmation email shortly with your order details and tracking info.
        </p>

        <div className="bg-zinc-50 rounded-sm border border-zinc-100 p-8 mb-10 text-left">
          <div className="flex items-center space-x-3 mb-4">
            <Package className="w-5 h-5 text-zinc-400" />
            <h2 className="font-bold uppercase tracking-tighter">
              Order Details
            </h2>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-500">Order Number:</span>
              <span className="font-bold uppercase">ORD-7294-8103</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Delivery Method:</span>
              <span className="font-bold">Standard Shipping (Free)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Estimated Delivery:</span>
              <span className="font-bold">3-5 Business Days</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/dashboard/orders" className="w-full sm:w-auto">
            <Button
              variant="outline"
              className="w-full h-14 rounded-full flex items-center justify-center space-x-2"
            >
              <span>View Order Status</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
          <Link href="/" className="w-full sm:w-auto">
            <Button
              variant="nike"
              className="w-full h-14 rounded-full flex items-center justify-center space-x-2"
            >
              <Home className="w-4 h-4" />
              <span>Back to Home</span>
            </Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
