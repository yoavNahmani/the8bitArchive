import { NextRequest, NextResponse } from "next/server";

const VALID_LOCALES = ["en", "ja"];

export async function GET(req: NextRequest, { params }: { params: Promise<{ locale: string }> }) {
 const { locale } = await params;

 if (!VALID_LOCALES.includes(locale)) {
  return NextResponse.json({ error: "Invalid locale" }, { status: 400 });
 }

 const referer = req.headers.get("referer") ?? "/";
 const response = NextResponse.redirect(referer);
 response.cookies.set("NEXT_LOCALE", locale, { path: "/", maxAge: 31536000, sameSite: "lax" });
 return response;
}
