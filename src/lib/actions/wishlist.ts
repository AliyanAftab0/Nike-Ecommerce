"use server";

import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { db } from "@/lib/db";
import { wishlists } from "@/lib/schema";
import { eq, and } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export async function toggleWishlist(productId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    throw new Error("You must be logged in to save favorites.");
  }

  const userId = session.user.id;

  const existing = await db.query.wishlists.findFirst({
    where: and(
      eq(wishlists.userId, userId),
      eq(wishlists.productId, productId)
    ),
  });

  if (existing) {
    await db.delete(wishlists).where(eq(wishlists.id, existing.id));
    revalidatePath(`/shop/${productId}`);
    revalidatePath("/dashboard/wishlist");
    return { favorited: false };
  } else {
    await db.insert(wishlists).values({
      userId,
      productId,
    });
    revalidatePath(`/shop/${productId}`);
    revalidatePath("/dashboard/wishlist");
    return { favorited: true };
  }
}

export async function getWishlistStatus(productId: string) {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) return false;

  const existing = await db.query.wishlists.findFirst({
    where: and(
      eq(wishlists.userId, session.user.id),
      eq(wishlists.productId, productId)
    ),
  });

  return !!existing;
}
