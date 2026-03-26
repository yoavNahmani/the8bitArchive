import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { connectDB } from "@/lib/db";
import AdminConfig from "@/models/AdminConfig";

type AdminGuard = { ok: true } | { ok: false; response: NextResponse };

export async function requireAdmin(): Promise<AdminGuard> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, response: NextResponse.json({ error: "Unauthorized" }, { status: 401 }) };
  }
  await connectDB();
  const config = await AdminConfig.findOne();
  if (!(config?.admins.includes(session.user.id) ?? false)) {
    return { ok: false, response: NextResponse.json({ error: "Forbidden" }, { status: 403 }) };
  }
  return { ok: true };
}

export async function isAdminSession(): Promise<boolean> {
  const session = await auth();
  if (!session?.user?.id) return false;
  await connectDB();
  const config = await AdminConfig.findOne();
  return config?.admins.includes(session.user.id) ?? false;
}
