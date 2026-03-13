import { NextRequest, NextResponse } from "next/server";
import { getSongs } from "@/lib/queries";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const query = searchParams.get("query") ?? "";
  const mode = searchParams.get("mode") ?? "name";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.max(1, parseInt(searchParams.get("limit") ?? "30", 10));

  const data = await getSongs(query, mode, page, limit);
  return NextResponse.json(data);
}
