import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import SiteLike from "@/models/SiteLike";

export async function GET() {
  await connectDB();
  const doc = await SiteLike.findOne();
  return NextResponse.json({ count: doc?.count ?? 0 });
}

export async function POST() {
  await connectDB();
  const doc = await SiteLike.findOneAndUpdate(
    {},
    { $inc: { count: 1 } },
    { upsert: true, returnDocument: "after" },
  );
  return NextResponse.json({ count: doc.count });
}
