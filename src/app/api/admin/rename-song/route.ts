import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import Song from "@/models/Song";

export async function PUT(req: NextRequest) {
  const guard = await requireAdmin();
  if (!guard.ok) return guard.response;

  const { songId, newName } = await req.json();
  if (!songId || !newName) {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  await Song.findByIdAndUpdate(songId, { $set: { name: newName.trim() } });

  return NextResponse.json({ ok: true });
}
