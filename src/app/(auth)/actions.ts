"use server";

import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { createSession, destroySession } from "@/lib/session";

export type AuthState = { error?: string; values?: Record<string, string> } | undefined;

const signupSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  company: z.string().trim().min(1, "Enter your business name."),
  email: z.string().trim().toLowerCase().email("Enter a valid email address."),
  password: z.string().min(8, "Use at least 8 characters for your password."),
});

export async function signup(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const raw = Object.fromEntries(formData) as Record<string, string>;
  const values = { name: raw.name ?? "", company: raw.company ?? "", email: raw.email ?? "" };
  const parsed = signupSchema.safeParse(raw);
  if (!parsed.success) return { error: parsed.error.issues[0].message, values };
  const { name, company, email, password } = parsed.data;

  if (await db.user.findUnique({ where: { email } })) {
    return { error: "An account with this email already exists. Sign in instead.", values };
  }
  const user = await db.user.create({
    data: {
      name,
      email,
      passwordHash: await bcrypt.hash(password, 12),
      memberships: {
        create: {
          role: "OWNER",
          organization: {
            // Every new account can print sample labels right away, before any carrier is connected.
            create: { name: company, carrierAccounts: { create: { provider: "demo", name: "Demo carrier" } } },
          },
        },
      },
    },
  });
  await createSession(user.id);
  redirect("/orders");
}

export async function login(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const password = String(formData.get("password") ?? "");
  const user = email ? await db.user.findUnique({ where: { email } }) : null;
  // Same message for unknown email and wrong password, so accounts cannot be probed.
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return { error: "That email and password don't match.", values: { email } };
  }
  await createSession(user.id);
  redirect("/orders");
}

export async function logout() {
  await destroySession();
  redirect("/login");
}
