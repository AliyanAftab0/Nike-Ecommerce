import { auth } from "./auth";
import { db } from "./db";
import { users } from "./schema";
import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";

/**
 * Get the current session on the server
 */
export async function getSession() {
  const session = await auth.api.getSession({
    headers: await import("next/headers").then((m) => m.headers()),
  });
  
  return session;
}

/**
 * Require authentication - redirects to login if not authenticated
 */
export async function requireAuth() {
  const session = await getSession();
  
  if (!session) {
    redirect("/login");
  }
  
  return session;
}

/**
 * Require admin role - redirects to home if not admin
 */
export async function requireAdmin() {
  const session = await requireAuth();
  
  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });
  
  if (!user || user.role !== "admin") {
    redirect("/");
  }
  
  return { session, user };
}

/**
 * Check if current user is admin (non-redirecting)
 */
export async function isAdmin(): Promise<boolean> {
  const session = await getSession();
  
  if (!session) {
    return false;
  }
  
  const user = await db.query.users.findFirst({
    where: eq(users.id, session.user.id),
  });
  
  return user?.role === "admin";
}
