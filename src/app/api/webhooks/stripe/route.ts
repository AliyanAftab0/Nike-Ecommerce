import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { stripe } from "@/lib/stripe";
import { db } from "@/lib/db";
import { orders, products } from "@/lib/schema";
import { eq, sql } from "drizzle-orm";

export async function POST(req: Request) {
  const body = await req.text();
  const signature = (await headers()).get("Stripe-Signature") as string;

  let event: any;

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    );
  } catch (error: any) {
    return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 });
  }

  const session = event.data.object as any;

  if (event.type === "payment_intent.succeeded") {
    const orderId = session.metadata.orderId;

    if (!orderId) {
      return new NextResponse("Missing Order ID", { status: 400 });
    }

    // Update order status
    await db
      .update(orders)
      .set({
        paymentStatus: "succeeded",
        status: "processing",
        updatedAt: new Date(),
      })
      .where(eq(orders.id, orderId));

    // Optional: Reduce stock level logic here
    // This requires order items to be fetched/joined
  }

  return new NextResponse(null, { status: 200 });
}
