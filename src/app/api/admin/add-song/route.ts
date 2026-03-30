import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import Suggestion from "@/models/Suggestion";

export async function POST(req: NextRequest) {
 const guard = await requireAdmin();
 if (!guard.ok) return guard.response;

 const { name, link, datePlayed, coverLink } = await req.json();
 if (!name || !datePlayed) {
  return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
 }

 const song = await Suggestion.create({
  name: name.trim(),
  link: link?.trim() ?? "",
  datePlayed: new Date(datePlayed),
  coverLink: coverLink?.trim() ?? "",
  availableHighlight: !!coverLink?.trim(),
  suggestedBy: ["played without suggestion"],
 });

 return NextResponse.json({ ok: true, id: song._id });
}
