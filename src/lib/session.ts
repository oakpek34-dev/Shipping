import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { db } from "./db";
import { randomToken, sha256 } from "./crypto";

export const SESSION_COOKIE = "sp_session";
const SESSION_DAYS = 30;

export async function createSession(userId: string) {
  const token = randomToken();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 86_400_000);
  await db.session.create({ data: { userId, tokenHash: sha256(token), expiresAt } });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });
}

export async function destroySession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) await db.session.deleteMany({ where: { tokenHash: sha256(token) } });
  store.delete(SESSION_COOKIE);
}

export type Ctx = {
  user: { id: string; name: string; email: string };
  org: { id: string; name: string };
  role: "OWNER" | "ADMIN" | "MEMBER";
};

/** Current user and organization, or null when signed out. Deduplicated per request. */
export const getCtx = cache(async (): Promise<Ctx | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const session = await db.session.findUnique({
    where: { tokenHash: sha256(token) },
    include: {
      user: { include: { memberships: { include: { organization: true }, take: 1, orderBy: { id: "asc" } } } },
    },
  });
  if (!session || session.expiresAt < new Date()) return null;
  const membership = session.user.memberships[0];
  if (!membership) return null;
  return {
    user: { id: session.user.id, name: session.user.name, email: session.user.email },
    org: { id: membership.organization.id, name: membership.organization.name },
    role: membership.role,
  };
});

/** Use in pages and in every server action: all data access is scoped by ctx.org.id. */
export async function requireCtx(): Promise<Ctx> {
  const ctx = await getCtx();
  if (!ctx) redirect("/login");
  return ctx;
}
