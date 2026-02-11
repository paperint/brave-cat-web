"use server";

import { cookies } from "next/headers";

const NEXTAUTH_SESSION_TOKEN = process.env.NEXTAUTH_SESSION_TOKEN ?? "";

export async function getAuthToken() {
  const cookieStore = await cookies();
  const token = cookieStore.get(NEXTAUTH_SESSION_TOKEN)?.value ?? "";

  return token;
}
