import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import Song from "@/models/Song";

export async function POST(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const { songId, coverLink } = await req.json();
  if (!songId) {
    return NextResponse.json({ error: "Missing songId" }, { status: 400 });
  }

  await Song.findByIdAndUpdate(songId, {
    coverLink: coverLink ?? "",
    availableHighlight: !!coverLink,
  });

  return NextResponse.json({ ok: true });
}
