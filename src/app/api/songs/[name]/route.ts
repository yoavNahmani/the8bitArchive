import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Song from "@/models/Song";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ name: string }> },
) {
  await connectDB();
  const { name } = await params;
  const entries = await Song.find({ name: decodeURIComponent(name) })
    .sort({ datePlayed: -1 })
    .lean();
  return NextResponse.json({
    entries: entries.map((e) => ({
      datePlayed: e.datePlayed.toISOString(),
      suggestedBy: e.suggestedBy ?? [],
    })),
  });
}
