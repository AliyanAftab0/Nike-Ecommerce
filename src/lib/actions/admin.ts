"use server";

import { db } from "@/lib/db";
import { products, orders } from "@/lib/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

async function checkAdmin() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session || (session.user as any).role !== "admin") {
    throw new Error("Unauthorized");
  }
}

export async function deleteProduct(productId: string) {
  await checkAdmin();

  await db.delete(products).where(eq(products.id, productId));
  revalidatePath("/admin/products");
  revalidatePath("/shop");
}

export async function upsertProduct(data: any) {
  await checkAdmin();

  const { id, ...prodData } = data;

  if (id) {
    await db.update(products).set({
      ...prodData,
      updatedAt: new Date(),
    }).where(eq(products.id, id));
  } else {
    await db.insert(products).values({
      ...prodData,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  revalidatePath("/admin/products");
  revalidatePath("/shop");
  revalidatePath(`/shop/${id}`);
}

export async function updateOrderStatus(orderId: string, status: any) {
  await checkAdmin();

  await db.update(orders).set({
    status,
    updatedAt: new Date(),
  }).where(eq(orders.id, orderId));

  revalidatePath("/admin/orders");
  revalidatePath("/dashboard");
}
