import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { isAdminSession } from "@/lib/adminAuth";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) return NextResponse.json({ isAdmin: false });

  const isAdmin = await isAdminSession();
  return NextResponse.json({ isAdmin });
}
