import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import Ticket from "@/models/Ticket";
import type { TicketType } from "@/models/Ticket";
import { auth } from "@/auth";

const VALID_TYPES: TicketType[] = ["bug", "suggestion", "timestamp", "question", "other"];

export async function POST(req: NextRequest) {
 const body = await req.json().catch(() => null);
 const { type, message } = body ?? {};

 if (!VALID_TYPES.includes(type) || !message?.trim()) {
  return NextResponse.json({ error: "Missing or invalid fields" }, { status: 400 });
 }

 const session = await auth();
 const submittedBy = session?.user?.name ?? "anonymous";

 await connectDB();
 await Ticket.create({ type, message: message.trim(), submittedBy });

 return NextResponse.json({ success: true });
}
