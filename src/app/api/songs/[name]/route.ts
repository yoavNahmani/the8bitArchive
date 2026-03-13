import { NextRequest, NextResponse } from "next/server";
import { getSongEntries } from "@/lib/queries";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  const { name } = await params;
  const entries = await getSongEntries(decodeURIComponent(name));
  return NextResponse.json({ entries });
}
