import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Song from "@/models/Song";
import ScrapeState from "@/models/ScrapeState";
import { normalizeYoutubeLink } from "@/lib/normalizeYoutubeLink";

export async function GET(req: NextRequest) {
  await connectDB();

  const { searchParams } = req.nextUrl;
  const query = searchParams.get("query") ?? "";
  const mode = searchParams.get("mode") ?? "name";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.max(1, parseInt(searchParams.get("limit") ?? "30", 10));

  let filter: Record<string, unknown> = {};
  if (query) {
    if (mode === "link") {
      filter = { link: normalizeYoutubeLink(query) };
    } else if (mode === "user") {
      filter = { suggestedBy: { $regex: query, $options: "i" } };
    } else {
      filter = { name: { $regex: query, $options: "i" } };
    }
  }

  const [songs, total, state] = await Promise.all([
    Song.find(filter).sort({ datePlayed: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    Song.countDocuments(filter),
    ScrapeState.findOne(),
  ]);

  return NextResponse.json({
    songs,
    total,
    page,
    limit,
    lastScrapedDate: state?.lastScrapedDate ?? null,
  });
}
