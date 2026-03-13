import { NextResponse } from "next/server";
import { getLikes, incrementLikes } from "@/lib/queries";

export async function GET() {
  return NextResponse.json({ count: await getLikes() });
}

export async function POST() {
  return NextResponse.json({ count: await incrementLikes() });
}
