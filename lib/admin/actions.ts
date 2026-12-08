"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { SESSION_COOKIE, checkPassword, newSessionToken } from "@/lib/admin/auth";

export async function login(formData: FormData) {
  const password = String(formData.get("password") ?? "");
  // A fixed delay on every attempt slows down password guessing.
  await new Promise((r) => setTimeout(r, 800));
  if (!checkPassword(password)) redirect("/admin/?error=1");
  const { token, maxAge } = newSessionToken();
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/admin",
    maxAge,
  });
  redirect("/admin/");
}

export async function logout() {
  (await cookies()).delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/");
}
