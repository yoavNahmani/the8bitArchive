import { NextRequest, NextResponse } from "next/server";
import { getSongs } from "@/lib/queries";
import { auth } from "@/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const query = searchParams.get("query") ?? "";
  const mode = searchParams.get("mode") ?? "name";
  const page = Math.max(1, parseInt(searchParams.get("page") ?? "1", 10));
  const limit = Math.max(1, parseInt(searchParams.get("limit") ?? "30", 10));

  if (mode === "user") {
    const session = await auth();
    if (!session?.user?.name) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (session.user.name.toLowerCase() !== query.toLowerCase()) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const data = await getSongs(query, mode, page, limit);
  return NextResponse.json(data);
}
