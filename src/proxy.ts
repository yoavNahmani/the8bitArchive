import { NextRequest, NextResponse } from "next/server";

const LOCALES = ["en", "ja"];
const DEFAULT_LOCALE = "en";

export function proxy(request: NextRequest) {
 const cookieLocale = request.cookies.get("NEXT_LOCALE")?.value;
 const locale = cookieLocale && LOCALES.includes(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;

 const headers = new Headers(request.headers);
 headers.set("x-next-intl-locale", locale);

 return NextResponse.next({ request: { headers } });
}

export const config = {
 matcher: ["/((?!api|_next|_vercel|.*\\..*).*)"],
};
