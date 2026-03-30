import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/adminAuth";
import { connectDB } from "@/lib/db";
import ScrapeState from "@/models/ScrapeState";

export async function GET() {
 const guard = await requireAdmin();
 if (!guard.ok) return guard.response;

 await connectDB();
 const state = await ScrapeState.findOne().lean();

 return NextResponse.json({
  lastScrapedDate: state?.lastScrapedDate ?? null,
  lastRunAt: state?.lastRunAt ?? null,
 });
}
